// src/scenes/SettingsMenu.js
export class SettingsMenu extends Phaser.Scene {
  constructor() {
      super('SettingsMenu');
  }

  init() {
      this.musicOn = this.registry.get('musicOn') ?? true;
      this.sfxOn   = this.registry.get('sfxOn')   ?? true;
  }

  preload() {
      // These keys map to your specific images
      this.load.image('checkbox_on',  'assets/HUD/check_square_color.png');
      this.load.image('checkbox_off', 'assets/HUD/check_square_color_cross.png');
  }

  create() {
      const { width, height } = this.scale;

      // Set background color (Light blue)
      this.cameras.main.setBackgroundColor('#B0E0E6'); // Or '#ADD8E6' etc.

      // Titel
      this.add.text(width / 2, height * 0.2, 'Einstellungen', {
          fontSize: '32px', color: '#ffffff',
      }).setOrigin(0.5);

      // Musik-Checkbox --- USING YOUR ORIGINAL LOGIC ---
      this.musicBox = this.add.image(width / 2 - 100, height * 0.4,
          this.musicOn ? 'checkbox_off' : 'checkbox_on' // Reverted to original
      )
      .setInteractive({ useHandCursor: true })
      .setScale(0.5)
      .on('pointerdown', () => {
          this.musicOn = !this.musicOn;
          this.registry.set('musicOn', this.musicOn);
          this.applySettings();
      });
      this.add.text(width / 2 - 60, height * 0.4, 'Musik', {
          fontSize: '24px', color: '#ffffff'
      }).setOrigin(0, 0.5);

      // SFX-Checkbox --- USING YOUR ORIGINAL LOGIC ---
      this.sfxBox = this.add.image(width / 2 - 100, height * 0.5,
          this.sfxOn ? 'checkbox_off' : 'checkbox_on' // Reverted to original
      )
      .setInteractive({ useHandCursor: true })
      .setScale(0.5)
      .on('pointerdown', () => {
          this.sfxOn = !this.sfxOn;
          this.registry.set('sfxOn', this.sfxOn);
          this.applySettings();
      });
      this.add.text(width / 2 - 60, height * 0.5, 'Soundeffekte', {
          fontSize: '24px', color: '#ffffff'
      }).setOrigin(0, 0.5);

      // Zurück-Button (with darker blue background)
      this.add.text(width / 2, height * 0.75, '← Zurück', {
          fontSize: '20px', color: '#ffffff',
          backgroundColor: '#4682B4', // Steel Blue (or your choice)
          padding: { x: 10, y: 5 }
      })
      .setOrigin(0.5)
      .setInteractive({ useHandCursor: true })
      .on('pointerdown', () => this.scene.start('Startgame'));

      // Initial settings application
      this.applySettings();
  }

  applySettings() {
      // Update checkbox textures based on the current state --- USING YOUR ORIGINAL LOGIC ---
      this.musicBox.setTexture(this.musicOn ? 'checkbox_off' : 'checkbox_on'); // Reverted
      this.sfxBox.setTexture(this.sfxOn   ? 'checkbox_off' : 'checkbox_on'); // Reverted

      // Mute/unmute background music
      const bgm = this.sound.get('backgroundsong');
      if (bgm) {
          bgm.setMute(!this.musicOn);
      }

      // SFX muting logic reminder (check registry before playing SFX elsewhere)
      // if (this.registry.get('sfxOn')) { this.sound.play('some_effect'); }
  }
}