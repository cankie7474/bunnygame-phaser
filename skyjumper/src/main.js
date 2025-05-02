import { SettingsMenu } from './scenes/SettingsMenu.js';
import { Start } from './scenes/Start.js';
import { Startgame } from './scenes/Startgame.js';
import { StartHard } from './scenes/StartHard.js';

const config = {
    type: Phaser.AUTO,
    title: 'SkyJumper',
    parent: 'game-container',
    width: 1722,
    height: 964,
    scene: [Startgame, Start, StartHard, SettingsMenu],
    physics:{
        default: 'arcade',
        arcade: {
            gravity:{y:400},
            debug: false
        }
    },
    pixelArt: false,
    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH
    },
}
new Phaser.Game(config);
            