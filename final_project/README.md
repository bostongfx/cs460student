# 3DSnake
<img width="374" height="185" alt="Screenshot 2026-12-09 155138" src="https://github.com/user-attachments/assets/dff4aa71-308f-4b66-b327-2550bdb56d14" />

# Description
3DSnake is a web base game based on the traditional snake game but adding one more dimension to it. This introduces one more layer of complexity making it more challenging and fun for the users. 

# Inspiration
The idea came from the snake game from google that many people played when they might have nothing to do. Combined with a 3D snake game from coolmath that I once saw that only goes around the outer faces of a cube. So I thought it would be cool to make this within a cube and added a up and down option of movement.

# Installation
The entire file is within the html file, copying it over will install the game.

# Tech Stack
1. HTML
2. CSS
3. THREE.js
   
# Features
1. Customizable grid and speed before the game start.
2. Three different camera angle, free view around the center, third person view from the snake, and first person view from the snake.
3. Movement controls are based on where the camera is looking from for more accurate controls since it was hard to keep track of the movements if you move your camera around.

# Controls
- W - Move away from the camera
- A - Move to the left from the camera 
- S - Move towards the camera
- D - Move to the right from the camera
- Space - Move up 
- Shift - Move down
- Tab - Switch camera angle

# Visuals
## Snake
<img width="200" height="99" alt="Screenshot 2026-12-18 131624" src="https://github.com/user-attachments/assets/9031914b-e86c-4d64-ab21-a5955ac77344" /><br>
The snake is consist on a cylinder geometry for the head with sphere geometry for the eyes. One continuous expanding tube geometry for the body. Lastly a simple cone geometry for the tail and we connect them together at the end.

## Apple
<img width="68" height="84" alt="Screenshot 2026-12-18 131626" src="https://github.com/user-attachments/assets/37e8aba7-8f12-42d1-bb5a-1ba0e4560b10" /><br>
The apple is created by a cube geometry for the fruit, another cube geometry for the stem and a circle geometry for the leaf. 

## Customizable Grid
<img width="515" height="190" alt="Screenshot 2026-12-09 155211" src="https://github.com/user-attachments/assets/5cab94a0-2b24-4073-8c02-19c3ac6e43ba" /><br>
The grid is created with line geometry with the dash option. It could be modified to a certain size by changing the value, cap at 25. 

# Future Improvements
There are many things this project can improve one. One of the main one is to remake the mesh to be more detailed. Add some sound effects and other effects when eating an apple or losing and wining the game. Could add a scoreboard for how far people have made. One more fun idea that could come is to introduce obstacle and other mechanics that already exists in regular snake game.   
