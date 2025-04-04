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
        this.load.image('lava', 'assets/Environment/lavaend.png')
        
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
    if (this.platforms.getChildren().length >= this.maxPlatforms) return;   

    // Y-Position berechnen
    let lastPlatformY = this.platforms.getChildren().length > 0 
        ? this.platforms.getChildren().at(-1).y
        : 0;

    let randomHeight = Phaser.Math.Between(
        Math.max(100, lastPlatformY - 150),
        Math.min(800, lastPlatformY + 200)
    );

    // X-Position berechnen
    let lastPlatformX = this.platforms.getChildren().length > 0 
        ? this.platforms.getChildren().at(-1).x
        : 0;

    let randomX = Phaser.Math.Between(
        lastPlatformX + 600,
        lastPlatformX + 1000
    );

    // ✅ Plattform erzeugen
    const platform = this.physics.add.sprite(randomX, randomHeight, 'ground');
    platform.body.setImmovable(true);
    platform.body.allowGravity = false;
    this.platforms.add(platform);

    this.platformCounter++;

    // 🥕 Karotte drauf
    if (this.platformCounter % 3 === 0) {
        const carrot = this.carrots.create(platform.x, platform.y - 150, 'carrot');
        carrot.setScale(0.75);
    }

    // 🧱 Spike drauf
    if (Phaser.Math.Between(0, 100) < 80) {
        const spike = this.spikes.create(platform.x, platform.y - platform.displayHeight / 2 - 12, 'spike');
        spike.setScale(0.8);
        spike.setDepth(1);
        spike.platformRef = platform;

        console.log('Spike gespawnt bei:', spike.x, spike.y);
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


        //  Tempo erhöhen bei jedem 100. Punkt
        if (this.score % 50 === 0) {
            this.speedFactor *= 1.1;
            console.log(`Tempo erhöht auf ${this.speedFactor}`);
        }
    }


    update() {
    // Hintergrund bewegen
    this.background.tilePositionX += 1 * this.speedFactor;

    // ✅ Spikes bewegen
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

    // ✅ Plattformen bewegen & ggf. ersetzen
    this.platforms.getChildren().forEach(function(ground) {
        ground.x -= 3 * this.speedFactor;

        if (ground.x < -ground.width) {
            ground.destroy();
            this.createGround();
        }
    }, this);

    // ✅ Karotten bewegen
    this.carrots.getChildren().forEach(function(carrot) {
        carrot.x -= 3 * this.speedFactor;

        if (carrot.x < -carrot.width) {
            carrot.destroy();
        }
    }, this);

    // ✅ Steuerung
    if (this.cursors.right.isDown) {
        this.player.setVelocityX(160);
        this.player.anims.play('right', true);
    }
    else if (this.cursors.left.isDown) {
        this.player.setVelocityX(-160);
        this.player.anims.play('left', true);
    }
    else {
        this.player.setVelocityX(0);
        this.player.anims.play('turns', true);
    }

    if (this.cursors.up.isDown && this.player.body.blocked.down) {
        this.player.setVelocityY(-400);
        this.player.anims.play('jump', true);
    }

    if (this.cursors.down.isDown) {
        this.player.setVelocityY(400);
        this.player.anims.play('godown', true);
    }
}
}
