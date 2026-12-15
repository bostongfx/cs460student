Virtual Claw Machine

Welcome to my virtual arcade claw machine!

Description:
Virtual Claw Machine is an interactive 3D arcade game created using Three.js and WebGL for my CS460 Computer Graphics 
final project at the University of Massachusetts Boston. The project recreates the experience of playing a traditional arcade 
claw machine in a virtual environment. Players can control a claw, move it around the machine, and attempt to grab prizes.
The machine includes three prize boxes inside the playing area. The goal is to position the claw above a prize and successfully
pick it up.

Three.js creates the scene, perspective camera and Webgl
renderer. The claw machine uses box geometry for the base,
roof, post and transparent walls. Each bear is built from 
scaled spheres for its body, head, ears, feet and face. 
The parts share a parent group, so moving a bear would
also move all of its parts. Hemisphere and directional
lights help show the shapes of the bear from different angles.

The claw is also a parent group. The two arms are child groups.
Changing the claw's x and z position moves it across the cabinet.
Changing its y position raise or lower the claw. Each arm rotates
around its own hinge. The left and right arms rotate in opposite
directions to open and close. The animation loop updates the claw
before rendering each frame. Movement steps use elapsed time
between frames to keep the claw's speed consistent.

Pressing space starts a sequence that lowers the claw, closes
the arms, raise the claws and carries a successful grab to 
the tray. When the arms closed, math.hypot(dx,dz) is used to 
measure the horizontal distance from the claw to each prize.
The prize must be within 0.22 scene units of the claw's center
to be picked up. When the claw misses, it rises and opens 
with an empty grab.

The orbit controls moves the camera around the center of
the claw machine. When a bear lands in the tray, the scores
increaases and that bear stay outside of the available prize
to be grabbed. The tray display the most recent grab. Reset 
restores each bear from its saved starting position, makes
all prizes available again, clear the scores, and returns 
the camera and claw to the starting position. 

Installation

To run this project, you will need:

- A modern web browser (Google Chrome recommended).
- A code editor such as Visual Studio Code.
- The project source files.

Steps to run the project:

1. Download or clone the project repository from GitHub.
2. Open the project folder in Visual Studio Code.
3. Open the project using a local development server, such as Live Server.
4. Open the provided local webpage in your browser.
5. Wait for the 3D claw machine to load.

   OR
Visit site: https://jli1512.github.io/cs460student/project/index 

Usage

Once the game loads, you can control the claw using your keyboard.

Controls:
| Key | Action |
| Arrow Up | Move the claw forward |
| Arrow Down | Move the claw backward |
| Arrow Left | Move the claw left |
| Arrow Right | Move the claw right |
| Spacebar | Grab a prize |

How to play:
1. Use the arrow keys to move the claw around the machine.
2. Position the claw above one of the prizes.
3. Press the Spacebar to close the claw and attempt to grab the prize.
4. If the claw successfully reaches a prize, the prize will attach to the claw.
5. If the claw does not reach a prize, it will return without one.

Visuals:

Main Game
<img width="2874" height="1308" alt="image" src="https://github.com/user-attachments/assets/07954c04-bb19-4364-9bfe-5c4fc3c80547" />


Prize Pickup
<img width="1022" height="684" alt="image" src="https://github.com/user-attachments/assets/c8637782-7c96-46b2-838c-f2d8d6841a43" />



Challenges and Solutions:

1. Moving the Claw

Problem: I needed to make the claw move around the machine while keeping its parts together.

Solution:I grouped the claw components together so they could move as one object. This allowed the claw 
and its arms to stay connected while moving.

2. Opening and Closing the Claw

Problem:I needed the claw arms to open and close together when the player attempted to grab a prize.

Solution: I used rotation to move the claw arms in opposite directions, allowing them to open and close around a prize.

3. Picking Up Prizes

Problem:I needed a way to determine whether the claw was close enough to a prize to pick it up.

Solution:I used a distance check to compare the position of the claw with the position of each prize.
If the claw was close enough, the prize would attach to the claw. Otherwise, the claw would return
without picking anything up.

Authors and Acknowledgments

This project was created by Joyce Li for CS460 - Computer Graphics at the University of Massachusetts Boston.

Technologies Used:
- Three.js
- WebGL
- JavaScript
- HTML
- CSS


I would like to thank Professor Daniel Haehn and the CS460 teaching staff for the course materials and guidance throughout the semester!
