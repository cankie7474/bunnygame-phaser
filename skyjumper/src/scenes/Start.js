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
        
        this.load.image('ground', 'assets/Environment/ground_grass.png')
        this.load.image('smallground', 'assets/Environment/ground_grass_small.png')
        this.load.image('brokenground', 'assets/Environment/ground_grass_small_broken.png')
        
    }

    create()
    {
        // background
        this.add.image(861, 482, 'background');

        this.player = this.physics.add.sprite(100, 450, 'bunny');
        this.player.setScale(2);
        this.player.setBounce(0.5);
        this.player.setCollideWorldBounds(true);
        // this.physics.add.collider(this.player, this.platforms);

       // static group
       this.platforms = this.physics.add.staticGroup();
        this.platforms.create(200, 800, 'ground');
        this.platforms.create(650, 700, 'ground');
        this.platforms.create(1100, 600, 'ground');
        this.platforms.create(1550, 50, 'ground');

        // 500 600,  950 500,  1400 400
        this.platforms.create(500, 600, 'smallground');
        this.platforms.create(950, 500, 'smallground');
        this.platforms.create(1400, 400, 'smallground');

        // 800 300, 1200 350
        this.platforms.create(800, 300, 'brokenground');
        this.platforms.create(1200, 350, 'brokenground');

        

        
    }

    update()
    {
        
    }
}

