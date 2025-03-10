import { Start } from './scenes/Start.js';

const config = {
    type: Phaser.AUTO,
    title: 'SkyJumper',
    parent: 'game-container',
    width: 1722,
    height: 964,
    physics:{
        default: 'arcade',
        arcade: {
            gravity:{y:300},
            debug: false
        }
    },
    pixelArt: false,
    scene: [
        Start
    ],
    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH
    },
}
new Phaser.Game(config);
            