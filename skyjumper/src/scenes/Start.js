export class Start extends Phaser.Scene
{
    platforms;
    cursors;
    player;
    carrots;
    platformCounter = 0;
    score = 0;
    scoreText;
    background;
    maxPlatforms = 3;
    minPlatformDistance = 150;
    gameOver = false;
    gameOverText;
    highscore = 0;
    speedFactor = 1;
    lives = 3;
    livesText;

    


    constructor()
    {
        super('Start');
    }

    preload()
    {
        this.load.image('background', 'assets/Background/background.jpg');
        this.load.spritesheet('bunny', 'assets/bunny_spreadsheet.png', {
            frameWidth: 120,
            frameHeight: 207


        });
        
        this.load.image('ground', 'assets/Environment/ground_grass.png')
        this.load.image('smallground', 'assets/Environment/ground_grass_small.png')
        this.load.image('brokenground', 'assets/Environment/ground_grass_small_broken.png')
        this.load.image('carrot', 'assets/Items/carrot_gold.png')
        this.load.image('spike', 'assets/Environment/spike_top.png')
        
    }

    create()
    {

        this.gameOver = false;
        this.score = 0;
        this.speedFactor = 1;
        this.scoreText = this.add.text(16, 16, 'Score: 0', {fontSize: '32px', fill: '#000'});
                    

        this.background = this.add.tileSprite(0, 0, 1722, 964, 'background');
        this.background.setOrigin(0, 0); 
        // Boden anpassen
        this.platforms = this.physics.add.group({
            immovable: true, // Alle Plattformen sind unbeweglich
            allowGravity: false // Keine Schwerkraft auf den Plattformen
        });
       ;

        this.platforms.create(350, 450, 'ground');
        this.platforms.create(1200, 400, 'ground');
        this.platforms.create(1800, 600, 'ground');


        for (let i = 0; i < this.maxPlatforms; i++) {
            this.createGround();
        }
        
      
        // In create()
        this.deathZone = this.physics.add.staticGroup();
        this.deathZone.create(400, 982, 'ground').setScale(10, 1).refreshBody();


        



        

        // add player
        this.player = this.physics.add.sprite(350, 350, 'bunny');
        this.player.setScale(0.5);
        this.player.setCollideWorldBounds(true);
        

        // add collider
        this.physics.add.collider(this.player, this.platforms);

        this.physics.add.collider(this.player, this.deathZone, this.handleGameOver, null, this);


        this.anims.create({
            key: 'left',
            frames: this.anims.generateFrameNumbers('bunny', { start: 1, end: 2 }),
            frameRate: 10,
            repeat: -1
        });

        this.anims.create({
            key: 'right',
            frames: this.anims.generateFrameNumbers('bunny', { start: 3, end: 4 }),
            frameRate: 10,
            repeat: -1
        });
        this.anims.create({
            key: 'turns',
            frames: [{key: 'bunny', frame: 0}]
        });
        this.anims.create({
            key: 'jump',
            frames: [{key: 'bunny', frame: 5}]
        });
        this.anims.create({
            key: 'godown',
            frames: [{key: 'bunny', frame: 5}]
        });
        

        
        this.cursors = this.input.keyboard.createCursorKeys();

        this.carrots = this.add.group({
            allowGravity: false
        }); // Gruppe der carrots definiert
       

        this.carrots = this.physics.add.group();

        this.physics.add.collider(this.carrots, this.platforms);
        this.physics.add.overlap(this.player, this.carrots, this.collectCarrots, null, this);
        this.scoreText = this.add.text(16, 16, 'Score: 0', {fontSize: '32px', fill: '#000'});

        this.livesText = this.add.text(16, 56, 'Leben: 3', { fontSize: '32px', fill: '#000' });

        this.spikes = this.physics.add.group({
        allowGravity: false,
        immovable: true
        });

        this.physics.add.overlap(this.player, this.spikes, this.hitSpike, null, this);  

    }

    createGround() {
        

        if (this.platforms.getChildren().length >= this.maxPlatforms) {
            return; // Wenn bereits 3 Plattformen existieren, nichts tun
        }
        
        let lastPlatformY = this.platforms.getChildren().length > 0 
                        ? this.platforms.getChildren()[this.platforms.getChildren().length - 1].y
                        :0;

        let randomHeight = 0;
        if (lastPlatformY > 700){
            randomHeight = Phaser.Math.Between(lastPlatformY - 200, 700);
        }
        else if (lastPlatformY < 300){
            randomHeight = Phaser.Math.Between(lastPlatformY, lastPlatformY + 200);
        }
        else {
            randomHeight = Phaser.Math.Between(lastPlatformY - 150, lastPlatformY + 200);
        }
        


        // Wenn keine Plattformen existieren, setze die erste Plattform zufällig
        let lastPlatformX = this.platforms.getChildren().length > 0 
                        ? this.platforms.getChildren()[this.platforms.getChildren().length - 1].x
                        : 0; // Wenn keine Plattform existiert, beginne bei 0

        

        let randomX = 0;
        if (this.platforms.getChildren().length < 2){
            randomX = Phaser.Math.Between(lastPlatformX + 450, 2000);
        }
        else{
            randomX = Phaser.Math.Between(lastPlatformX + 900, 2000);
        }
        

        // Erstelle Boden auf der rechten Seite des Bildschirms
        const platform = this.add.sprite(randomX, randomHeight, 'ground');
        this.physics.add.existing(platform);
        
        // Füge den Boden der Gruppe hinzu
        this.platforms.add(platform);

        
        this.platformCounter++;

        // Bei jeder 5. Plattform Karotte erzeugen
        if (this.platformCounter % 3 === 0) {
            const carrot = this.carrots.create(platform.x, platform.y - 150, 'carrot');
            carrot.setScale(0.75); // falls zu groß
        }

        platform = this.physics.add.sprite(randomX, randomHeight, 'ground');
        platform.body.setImmovable(true);
        platform.body.allowGravity = false;
        this.platforms.add(platform);
        
        if (Phaser.Math.Between(0, 100) < 30) { // 30 % Chance
        const spike = this.spikes.create(platform.x, platform.y - 40, 'spike');
        spike.setScale(2);
        spike.setDepth(1); // über der Plattform
        spike.platformRef = platform; // Verbindung der Plattform

        console.log('Spike gespawnt bei:', platform.x, platform.y - 40);
}


    }


    handleGameOver() {
    if (this.gameOver) return;
    console.log('Game Over');
    this.gameOver = true;

    this.physics.pause();
    this.player.anims.stop();
    this.player.setTint(0xff0000);

    const cam = this.cameras.main;

    //  Einfacher dunkler Hintergrund
    this.add.rectangle(
        cam.scrollX + cam.width / 2,
        cam.scrollY + cam.height / 2,
        cam.width,
        cam.height,
        0x000000,
        0.5
    ).setOrigin(0.5);

    // Weißer Text drüber
    this.gameOverText = this.add.text(
        cam.scrollX + cam.width / 2,
        cam.scrollY + cam.height / 2,
        `Game Over\n\nScore: ${this.score}\nHighscore: ${this.highscore}\n\nDrücke R zum Neustart`,
        { fontSize: '32px', fill: '#fff', align: 'center' }
    ).setOrigin(0.5);

    this.input.keyboard.once('keydown-R', () => {
        this.scene.restart();
    });
}



    collectCarrots(player, carrot) {
        carrot.disableBody(true, true);
    
        this.score += 10;
        this.scoreText.setText('Score: ' + this.score);


        // 🔥 Tempo erhöhen bei jedem 200. Punkt
        if (this.score % 50 === 0) {
            this.speedFactor *= 1.1;
            console.log(`Tempo erhöht auf ${this.speedFactor}`);
        }
    }


    update() {
        // Hintergrund bewegen
        this.background.tilePositionX += 1 * this.speedFactor;

        // Alle Plattformen bewegen
        this.platforms.getChildren().forEach(function(ground) {
            ground.x -= 3 * this.speedFactor; // Beweg die Böden nach links

        this.spikes.getChildren().forEach(function(spike) {
    if (spike.platformRef) {
        spike.x = spike.platformRef.x;
        spike.y = spike.platformRef.y - 40;
    } else {
        spike.x -= 3 * this.speedFactor;
    }

    if (spike.x < -spike.width) {
        spike.destroy();
    }
}, this);

        // Wenn der Boden aus dem Bildschirm verschwindet, erstell einen neuen Boden
        if (ground.x < -ground.width) {
            // Zerstöre den Boden und erstelle einen neuen Boden mit einer zufälligen Höhe
            ground.destroy();
            this.createGround();  // Erstelle einen neuen Boden am rechten Rand
        }
        }, this);  // Achte darauf, dass der Kontext korrekt gesetzt wird

        // karotte mitbewegen und despawnen
        this.carrots.getChildren().forEach(function(carrot) {
            carrot.x -= 3 * this.speedFactor;

            if (carrot.x < -carrot.width) {
            carrot.destroy();
            }
        }, this);

        if  (this.cursors.right.isDown){
            this.player.setVelocityX(160);
            this.player.anims.play('right', true);
            
        }
        else if (this.cursors.left.isDown){
            this.player.setVelocityX(-160);
            this.player.anims.play('left', true);
        }
        else{
            this.player.setVelocityX(0);
            this.player.anims.play('turns', true);
        }
        if (this.cursors.up.isDown && this.player.body.blocked.down){
            this.player.setVelocityY(-400);
            this.player.anims.play('jump', true);
        }
        if (this.cursors.down.isDown){
            this.player.setVelocityY(400);
            this.player.anims.play('godown', true);
        }
    }
}