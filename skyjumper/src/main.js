import { Start } from './scenes/Start.js';
import { Startgame } from './scenes/Startgame.js';

const config = {
    type: Phaser.AUTO,
    title: 'SkyJumper',
    parent: 'game-container',
    width: 1722,
    height: 964,
    scene: [Startgame, Start],
    physics:{
        default: 'arcade',
        arcade: {
            gravity:{y:300},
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
            