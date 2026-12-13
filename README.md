# Jelly Jump

A Doodle Jump–style platform game made with p5.js for the TGPG14 final project at Jönköping University.

## How to play
- Open `index.html` in a browser
- Press **SPACE** to start
- Move with **← →** or **A / D**
- The Jelly Cube jumps automatically. Land on platforms and climb as high as you can
- Falling off the bottom of the screen ends the game. Press **SPACE** to play again

## Platforms
- **Green**: normal, stays still
- **Blue**: moving, slides left and right
- **Brown**: breaking, breaks and falls when you land on it

## Code structure
- `index.html`: loads p5.js and the game files
- `player.js`: `Player` class (gravity, jumping, controls, drawing the Jelly Cube)
- `platform.js`: `Platform` class (the three platform types and landing detection)
- `sketch.js`: game loop, scrolling, spawning platforms, score, start and game over screens
  
