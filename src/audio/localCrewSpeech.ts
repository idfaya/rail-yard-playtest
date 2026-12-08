import { CAPTION_SCRIPT } from './captionScript.generated.ts';

export function createLocalCrewSpeech(getVolume: () => number) {
  let timer: ReturnType<typeof setTimeout> | null = null;
  let active: SpeechSynthesisUtterance | null = null;

  function stop(): void {
    if (timer !== null) clearTimeout(timer);
    timer = null;
    if (!active) return;
    active = null;
    globalThis.speechSynthesis?.cancel();
  }

  function speak(id: string, take: number | null, language: string, delayS: number): boolean {
    const synth = globalThis.speechSynthesis;
    if (!synth || typeof SpeechSynthesisUtterance !== 'function' || getVolume() <= 0) return false;
    const locale = language.toLowerCase().startsWith('zh') ? 'zh-CN' : 'en-US';
    const rows = CAPTION_SCRIPT[id]?.[locale];
    const text = rows?.[take ?? 0] ?? rows?.[0];
    if (!text) return false;
    const localVoices = synth.getVoices().filter(voice => voice.localService);
    const voice = localVoices.find(candidate => candidate.lang.replace('_', '-').toLowerCase() === locale.toLowerCase())
      ?? localVoices.find(candidate => candidate.lang.toLowerCase().startsWith(locale.slice(0, 2)));
    if (!voice) return false;

    stop();
    timer = setTimeout(() => {
      timer = null;
      const volume = Math.max(0, Math.min(1, getVolume()));
      if (!volume) return;
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.voice = voice;
      utterance.lang = voice.lang;
      utterance.rate = 1.08;
      utterance.pitch = 0.90;
      utterance.volume = volume * 0.80;
      utterance.onend = utterance.onerror = () => {
        if (active === utterance) active = null;
      };
      active = utterance;
      synth.speak(utterance);
    }, Math.max(0, delayS * 1000));
    return true;
  }

  return { speak, stop };
}
