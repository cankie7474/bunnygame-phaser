export class Start extends Phaser.Scene
{
    constructor()
    {
        super('Start');
    }

    preload()
    {
        this.load.image('background', 'assets/Background/background.jpg');
        this.load.spritesheet('bunny', 'assets/bunny_spreadsheet.png', {
            frameWidth: 28,
            frameHeight: 48

        });
        
    }

    create()
    {
        // background
        this.add.image(900, 600, 'background');

        this.player = this.physics.add.sprite(100, 450, 'bunny');
        this.player.setBounce(0.5);
        this.player.setCollideWorldBounds(true);
        // this.physics.add.collider(this.player, this.platforms);




        

        
    }

    update()
    {
        
    }
}

