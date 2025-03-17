export class Start extends Phaser.Scene
{
    platforms;
    player;
    background;
    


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

        this.background = this.add.tileSprite(0, 0, 1722, 964, 'background');
        this.background.setOrigin(0, 0); 
        // Boden anpassen
        this.platforms = this.add.tileSprite(0, 914, 1722, 50, 'ground');  
        this.platforms.setOrigin(0, 0); 
      

        

        // add player
        this.player = this.physics.add.sprite(100, 450, 'bunny');
        this.player.setScale(2);
        this.player.setBounce(0.5);
        this.player.setCollideWorldBounds(true);

        // add collider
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
        // Hintergrund bewegen
        this.background.tilePositionX += 1;

        // Boden bewegen
        this.platforms.tilePositionX += 2;

         this.grounds.getChildren().forEach(function(ground) {
        ground.x -= 4; // Beweg die Böden nach links

        // Wenn der Boden aus dem Bildschirm verschwindet, erstell einen neuen Boden
        if (ground.x < -ground.width) {
            ground.destroy();  // Zerstöre den alten Boden
            this.createGround();  // Erstelle einen neuen Boden
        }
    }, this);
}
    createGround() {
        // Zufällige Höhe für den Boden, zum Beispiel zwischen 500 und 600
        const randomHeight = Phaser.Math.Between(0, 964);

        // Neuen Boden bei der rechten Seite des Bildschirms spawnen
        const platform = this.add.tileSprite(1722, randomHeight, 1722, 50, 'ground'); // x: 1722, um außerhalb des Bildschirms zu starten
        platform.setOrigin(0, 0);

        // Füge den Boden der Gruppe hinzu
        this.platforms.add(platform);
}
}