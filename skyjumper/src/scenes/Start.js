export class Start extends Phaser.Scene
{
    constructor()
    {
        super('Start');
    }

    preload()
    {
        this.load.image('background', 'assets/Background/background.jpg');
        // this.load.image('logo', 'assets/phaser.png');

        //  The ship sprite is CC0 from https://ansimuz.itch.io - check out his other work!
        // +this.load.spritesheet('ship', 'assets/spaceship.png', { frameWidth: 176, frameHeight: 96 });
    }

    create()
    {
        // this.background = this.add.tileSprite(640, 360, 1280, 720, 'background');
        this.background = this.add.tileSprite(this.cameras.main.width / 2, this.cameras.main.height / 2, 1800, 1200, 'background');
        this.background.setScale(
            this.cameras.main.width / 1800,  // Skaliert zur Spielbreite (1280/1800)
            this.cameras.main.height / 1200  // Skaliert zur Spielhöhe (720/1200)
            );
        
        this.background.setScrollFactor(0);



        const logo = this.add.image(640, 200, 'logo');

        
    }

    update()
    {
        
    }
}

