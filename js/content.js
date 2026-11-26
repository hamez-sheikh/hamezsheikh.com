/* Local editorial record. Build dates use resume dates where available. */
const portfolio = {
  release: '2026-11-23',
  email: 'hamezsheikhh@gmail.com',
  github: 'https://github.com/hamez-sheikh',
  linkedin: 'https://www.linkedin.com/in/hamezsheikh/',
  interests: ['Robotics', 'Sensors & systems', 'Code that drives motion', 'Hands-on prototypes'],
  workbenchNote: 'A robot needs a plan for when its sensors go quiet. In my ROS 2 simulation, stale range readings tell the rover to stop.',
  projects: [
    {
      slug: 'mooncake', title: 'Mooncake: Re-Engineering Competition winners (McMaster finals, Nov 2026)', date: '', label: 'Winners · McMaster finals',
      categories: [], tags: ['Mechanical design', 'Human factors', 'Concept study'],
      summary: 'A rescue litter concept for moving a fully suited astronaut with one crewmate and no rover.',
      cover: ['assets/re-eng/mooncake-team-certificates.jpg', 'Certificates of achievement in front of the Re-Engineering title slide'],
      photos: [
        ['assets/re-eng/mooncake-team-certificates.jpg', 'Certificates of achievement in front of the Re-Engineering title slide'],
        ['assets/re-eng/mooncake-certificates.jpg', 'Certificates of achievement at the finals'],
        ['assets/re-eng/mooncake-presenting-team.jpg', 'Presenting our cost breakdown at the finals'],
        ['assets/re-eng/mooncake-presenting.jpg', 'Presenting the Mooncake concept at the finals']
      ],
      images: [
        ['assets/re-eng/isometric-concept.png', 'Isometric sketch of the two-wheel litter, low bed and forward tow frame'],
        ['assets/re-eng/top-view.png', 'Top-view sketch of wheel placement and the forward towing connection'],
        ['assets/re-eng/side-view.png', 'Side profile of the low patient bed and angled tow connection'],
        ['assets/re-eng/underside-support.png', 'Underside sketch showing longitudinal support beams'],
        ['assets/re-eng/wheel-concepts.png', 'Two airless wheel sketches comparing curved spokes and spring-link construction']
      ]
    },
    {
      slug: 'ros2-rover-controller', title: 'ROS 2 Autonomous Rover Controller', date: '2026-07-01', label: 'Simulation',
      categories: ['Robotics', 'Software'], tags: ['Python', 'ROS 2 Jazzy', 'rclpy', 'HTML', 'JavaScript', 'Canvas', 'colcon', 'pytest'],
      summary: 'I built a simulated rover that steers around obstacles and stops when range readings go stale.',
      detail: 'I split sensing, control, simulation and monitoring into separate ROS 2 nodes. The rover steers from distance readings and has a recovery routine for when it gets stuck. The repository explains the terminal simulation and the Canvas browser view, which runs in a ROS 2 environment on port 8080.',
      video: 'https://github.com/user-attachments/assets/7e69dded-a63d-4cf6-b85f-01e3a772facc',
      images: [
        ['assets/projects/ros2-rover-controller-1.png', 'Browser simulation showing the rover and obstacles from above'],
        ['assets/projects/ros2-rover-controller-2.png', 'Later frame from the ROS 2 rover browser simulation']
      ]
    },
    {
      slug: 'Automated-Recycling-Conveyor-Belt', title: 'Automated Recycling Conveyor Belt', date: '2026-01-01', label: 'Physical prototype',
      categories: ['Robotics', 'Hardware'], tags: ['Arduino Uno', 'C++', 'Flying Fish IR sensor', 'TCS3200/TCS230', 'L298N', 'DC motor', 'Servo'],
      summary: 'I built an Arduino conveyor that sorts objects into bins by color.',
      detail: 'A Flying Fish infrared sensor triggers the TCS3200/TCS230 color read. An L298N drives the DC belt motor, and a servo gate routes the object from the color reading. The repo has a flowchart, a PDF code listing and a video of the build.',
      videoFile: 'Automatic%20conveyor%20belt.mp4',
      images: [
        ['assets/projects/Automated-Recycling-Conveyor-Belt-1.png', 'Assembled conveyor belt and color-sorting prototype'],
        ['assets/projects/Automated-Recycling-Conveyor-Belt-2.png', 'Flowchart for sensing and sorting objects'],
        ['assets/projects/Automated-Recycling-Conveyor-Belt-3.png', 'Early frame from the conveyor demonstration'],
        ['assets/projects/Automated-Recycling-Conveyor-Belt-4.png', 'Later frame from the conveyor demonstration']
      ]
    },
    {
      slug: 'Autonomous-Obstacle-Avoiding-Robot-Car', title: 'Autonomous Obstacle-Avoiding Robot Car', date: '2026-03-15', label: 'Physical prototype',
      categories: ['Robotics', 'Hardware'], tags: ['Arduino Uno', 'C++', 'Servo.h', 'HC-SR04', 'Continuous-rotation servos'],
      summary: 'I used ultrasonic distance readings to make a small Arduino car react to obstacles.',
      detail: 'The HC-SR04 measures range from echo timing. Below 10 cm, the sketch changes the continuous-rotation servo commands to steer away. The repo includes the Arduino sketch, wiring diagram and demo.',
      videoFile: 'robot-car-demo.mp4',
      images: [
        ['assets/projects/Autonomous-Obstacle-Avoiding-Robot-Car-1.png', 'Assembled ultrasonic obstacle-avoiding robot car'],
        ['assets/projects/Autonomous-Obstacle-Avoiding-Robot-Car-2.png', 'Wiring diagram for the Arduino car'],
        ['assets/projects/Autonomous-Obstacle-Avoiding-Robot-Car-3.png', 'Early frame from the robot car driving demo'],
        ['assets/projects/Autonomous-Obstacle-Avoiding-Robot-Car-4.png', 'Later frame from the robot car driving demo']
      ]
    },
    {
      slug: 'Autonomous-Line-Following-Robot', title: 'Autonomous Line-Following Robot', date: '2025-07-01', label: 'Team build',
      categories: ['Robotics', 'Hardware'], tags: ['Arduino', 'Infrared line sensors'],
      summary: 'My team built an Arduino robot that follows a marked track using infrared readings.',
      detail: 'I built this four-wheel autonomous line-following robot with my team at the University of Toronto Robotics for Sustainable Economic Growth Around the World program in July 2025. We used Arduino C++, infrared sensors, motor control and PID-style speed adjustments. I helped guide construction and testing and assigned roles by strengths. Together we tackled sensor threshold calibration, uneven motor speeds, turning accuracy and oscillation around the line.',
      videoFile: 'line-following-demo.mp4',
      images: [
        ['assets/projects/Autonomous-Line-Following-Robot-1.png', 'Team-built Arduino line-following robot'],
        ['assets/projects/Autonomous-Line-Following-Robot-2.png', 'Early frame of the robot on its marked track'],
        ['assets/projects/Autonomous-Line-Following-Robot-3.png', 'Later frame of the line-following track demo']
      ]
    },
    {
      slug: 'vr-game-prototype', title: 'VR Game Prototype', date: '2025-07-01', label: 'Game prototype',
      categories: ['Software'], tags: ['JavaScript', '3D', 'VR', 'Game logic'],
      summary: 'I built an interactive VR game prototype inspired by Clash Royale with more than 1,000 lines of JavaScript.',
      detail: 'I built the prototype at Exploring the Engineering Toolkit: Virtual Reality at the University of Toronto in July 2025. I created 3D elements, programmed interactions and game-state behaviour, and handled user input. Debugging the interaction logic helped me refine the user experience and design of the virtual environment.',
      images: []
    },
    {
      slug: 'prosthetic-hand-prototype', title: 'Servo-Actuated Prosthetic Hand', date: '2025-08-01', label: 'Assistive technology prototype',
      categories: ['Robotics', 'Hardware'], tags: ['Arduino', 'Servos', 'Assistive tech'],
      summary: 'I designed and programmed an Arduino servo-actuated prosthetic-hand prototype for an assistive-technology challenge.',
      detail: 'I built the prototype at Exploring the Brain: From Neurons to Prosthetics at the University of Toronto in August 2025. The challenge aimed to recreate controlled hand motion for a pianist with nerve damage. I programmed servo actuation with Arduino and explored how robotic motion can support assistive technology. I also took part in a neuroengineering demonstration on how electrical stimulation and neural signals influence movement through nerves and muscles.',
      images: []
    }
  ],
  notes: [
    { slug: 'when-range-data-goes-stale', date: '2026-07-10', category: 'Software', title: 'When range data goes stale', project: 1,
      paragraphs: ['In my ROS 2 rover, the distance reading drives the steering decision. I also check the age of the reading, so if updates stop the controller commands the rover to stop.', 'I kept the decision logic in Python apart from the ROS 2 nodes. That lets me test the logic with pytest and inspect how it behaves in the browser simulation.'] },
    { slug: 'sorting-by-color', date: '2026-03-15', category: 'Hardware', title: 'Sorting by color on an Arduino', project: 2,
      paragraphs: ['The conveyor starts the sorting decision when the infrared sensor detects an object. Then the color sensor takes a reading, and the servo gate directs the object to a bin.', 'I included the flowchart with the project. It shows how detection, color classification and routing fit together.'] }
  ]
};

