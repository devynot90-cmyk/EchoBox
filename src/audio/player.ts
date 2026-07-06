import { Howl } from 'howler';
import { usePlayer } from '@/store/player';

export class AudioPlayer {
  private sound: Howl | null = null;
  private currentFilePath: string = '';

  constructor() {}

  async play(filePath: string): Promise<void> {
    if (this.sound && this.currentFilePath === filePath) {
      this.sound.play();
      return;
    }

    this.stop();

    this.sound = new Howl({
      src: [filePath],
      html5: true,
      onplay: () => {
        usePlayer.setState({ isPlaying: true });
      },
      onpause: () => {
        usePlayer.setState({ isPlaying: false });
      },
      onstop: () => {
        usePlayer.setState({ isPlaying: false });
      },
      onend: () => {
        usePlayer.getState().nextTrack();
      },
    });

    this.currentFilePath = filePath;
    this.sound.play();
  }

  pause(): void {
    if (this.sound) {
      this.sound.pause();
    }
  }

  stop(): void {
    if (this.sound) {
      this.sound.stop();
      this.sound = null;
    }
  }

  setVolume(volume: number): void {
    if (this.sound) {
      this.sound.volume(Math.max(0, Math.min(1, volume)));
    }
  }

  seek(position: number): void {
    if (this.sound) {
      this.sound.seek(position);
    }
  }

  getCurrentTime(): number {
    return this.sound ? this.sound.seek() : 0;
  }

  getDuration(): number {
    return this.sound ? this.sound.duration() : 0;
  }

  isPlaying(): boolean {
    return this.sound ? this.sound.playing() : false;
  }
}

export const audioPlayer = new AudioPlayer();
