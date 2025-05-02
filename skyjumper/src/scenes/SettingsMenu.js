// src/scenes/SettingsMenu.js
export class SettingsMenu extends Phaser.Scene {
    constructor() {
      super('SettingsMenu');
    }
  
    init() {
      // Lade vorherige Einstellungen oder setze Default = AN
      this.musicOn = this.registry.get('musicOn') ?? true;
      this.sfxOn   = this.registry.get('sfxOn')   ?? true;
    }
  
    preload() {
      // Deine Checkbox-Sprites
      this.load.image('checkbox_on',  'assets/HUD/check_square_color.png');        // leeres Kästchen
      this.load.image('checkbox_off', 'assets/HUD/check_square_color_cross.png');  // Kästchen mit X
    }
  
    create() {
      const { width, height } = this.scale;
  
      // Titel
      this.add.text(width/2, height*0.2, 'Einstellungen', {
        fontSize: '32px',
        color: '#ffffff'
      }).setOrigin(0.5);
  
      // Musik-Checkbox (X = AN, leeres Kästchen = AUS)
      this.musicBox = this.add.image(width/2 - 100, height*0.4,
        this.musicOn ? 'checkbox_off' : 'checkbox_on'
      )
      .setInteractive({ useHandCursor: true })
      .setScale(0.5)
      .on('pointerdown', () => {
        this.musicOn = !this.musicOn;
        this.registry.set('musicOn', this.musicOn);
        this.applySettings();
      });
      this.add.text(width/2 - 60, height*0.4, 'Musik', {
        fontSize: '24px',
        color: '#ffffff'
      }).setOrigin(0, 0.5);
  
      // SFX-Checkbox (X = AN, leeres Kästchen = AUS)
      this.sfxBox = this.add.image(width/2 - 100, height*0.5,
        this.sfxOn ? 'checkbox_off' : 'checkbox_on'
      )
      .setInteractive({ useHandCursor: true })
      .setScale(0.5)
      .on('pointerdown', () => {
        this.sfxOn = !this.sfxOn;
        this.registry.set('sfxOn', this.sfxOn);
        this.applySettings();
      });
      this.add.text(width/2 - 60, height*0.5, 'Soundeffekte', {
        fontSize: '24px',
        color: '#ffffff'
      }).setOrigin(0, 0.5);
  
      // Zurück-Button
      this.add.text(width/2, height*0.75, '← Zurück', {
        fontSize: '20px',
        color: '#ffffff',
        backgroundColor: '#0003',
        padding: { x: 10, y: 5 }
      })
      .setOrigin(0.5)
      .setInteractive({ useHandCursor: true })
      .on('pointerdown', () => {
        this.scene.start('Startgame');
      });
    }
  
    applySettings() {
      // tausche Checkbox-Texuren
      this.musicBox.setTexture(
        this.musicOn ? 'checkbox_off' : 'checkbox_on'
      );
      this.sfxBox.setTexture(
        this.sfxOn   ? 'checkbox_off' : 'checkbox_on'
      );
  
      // BGM muten/un-muten
      const bgm = this.sound.get('backgroundsong');
      if (bgm) bgm.setMute(!this.musicOn);
  
      // alle SFX muten/un-muten
      this.sound.mute = !this.sfxOn;
    }
  }
  