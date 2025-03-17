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

        // Static group zuerst definieren
        this.platforms = this.physics.add.staticGroup();

        // Dann den Spieler hinzufügen
        this.player = this.physics.add.sprite(100, 450, 'bunny');
        this.player.setScale(2);
        this.player.setBounce(0.5);
        this.player.setCollideWorldBounds(true);

        // Collider nach der Definition der Plattformen setzen
        this.physics.add.collider(this.player, this.platforms);


       // static group
       this.platforms = this.physics.add.staticGroup();
       this.platforms.create(100, 850, 'ground');
       this.platforms.create(500, 750, 'smallground');
       this.platforms.create(900, 650, 'ground');
       this.platforms.create(1250, 600, 'brokenground');
       this.platforms.create(1500, 500, 'smallground');
       this.platforms.create(1700, 400, 'ground');

    update()
    {
        
    }
}

}