import { canvas, Engine, Text } from 'tscratch';
import Puck from './sprites/Puck.ts';
import Player from './sprites/Player.ts';

const engine = Engine.init();
engine.setMaxFramesPerSecond(60);

// Watermark
new Text({
    content: 'Made with TScratch',
    x: -canvas.width / 2 + 5,
    y: canvas.height / 2 - 5,
    align: 'left',
    baseline: 'top'
});

// Player
const player = new Player({
    color: 'red',
    radius: 30,
    outlineWidth: 3
});

// Puck
const puck = new Puck({
    player,
    radius: 15
});

engine.setLoop('main', () => {

    // Update sprites
    puck.update();
    player.update();

});