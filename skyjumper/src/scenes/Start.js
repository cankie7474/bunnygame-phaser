export class Start extends Phaser.Scene
{
    platforms;
    player;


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

        // static group
       this.platforms = this.physics.add.staticGroup();
       this.platforms.create(100, 850, 'ground');
       this.platforms.create(500, 750, 'smallground');
       this.platforms.create(900, 650, 'ground');
       this.platforms.create(1250, 600, 'brokenground');
       this.platforms.create(1500, 500, 'smallground');
       this.platforms.create(1700, 400, 'ground');

        // add player
        this.player = this.physics.add.sprite(100, 450, 'bunny');
        this.player.setScale(2);
        this.player.setBounce(0.5);
        this.player.setCollideWorldBounds(true);

        // add collider | not working
        this.physics.add.collider(this.player, this.platforms);

         // animation
        this.anims.create({
            key: 'left',
            frames: this.anims.generateFrameNumbers('bunny', {start: 0, end: 3}), // vier frames
            frameRate: 10,
            repeat: -1
        });

        this.anims.create({
            key: 'right',
            frames: this.anims.generateFrameNumbers('bunny', {start: 5, end: 8}), // vier frames
            frameRate: 10,
            repeat: -1
        });

        this.anims.create({
            key: 'turns',
            frames: [{key: 'bunny', frame: 4}]
        });
       

}

update()
{

}

}