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
    { slug: 'when-range-data-goes-stale', date: '2026-07-10', category: 'Software', title: 'When the rover’s sensor goes quiet', project: 1,
      mood: 'Watchdog on',
      tools: ['Python', 'ROS 2 Jazzy', 'colcon', 'pytest'],
      lesson: 'A controller needs its own clock so it can stop when the sensor goes quiet.',
      paragraphs: [
        'I built a simulated rover to teach myself ROS 2 and Python. I wanted to take the loop I knew from Arduino projects, sense, decide, act, and split it into separate ROS 2 nodes.',
        'Steering around an obstacle was only half the job. If the sensor went quiet and the controller waited for another message, the rover could keep following its last command. Even a perfectly good distance reading has a shelf life.',
        'I put the controller on its own timer and made it send zero velocity when the latest reading got too old. To check it, I stopped just the sensor node and watched the rover freeze in place.',
        'I kept the decision logic in pure Python so I could test the timeout with pytest without launching ROS. Now I think of the age of a reading as part of the reading itself.'
      ]
    },
    { slug: 'sorting-by-color', date: '2026-03-15', category: 'Hardware', title: 'Sorting by color, one item at a time', project: 2,
      mood: 'Dialing it in',
      tools: ['Arduino Uno', 'Flying Fish IR sensor', 'TCS3200', 'L298N', 'DC motor', 'Servo motor'],
      lesson: 'A good color reading needs the object, the sensor and the gate to meet at the right time.',
      paragraphs: [
        'I built a little conveyor that sends objects into bins by color. A DC motor keeps the belt moving while an infrared sensor tells the Arduino an item has arrived.',
        'I tried several sensors before settling on the Flying Fish for object detection. Getting the belt aligned and telling similar colors apart took calibration, and the gate needed its own angles for sorting.',
        'I gave each object a brief moment to line up with the color sensor after detection. The Arduino classifies the color, then the servo holds the gate in position until the object clears the sensor. The gate then returns to its starting position for the next item.',
        'I drew a flowchart to show how detection, classification and routing fit together. If I revisit the build, I’d try better shielding around the sensors and finer color calibration.'
      ]
    },
    { slug: 'ten-centimetres-to-turn', date: '2026-03-15', category: 'Hardware', title: 'Ten centimetres to turn', project: 3,
      mood: 'Echo check',
      tools: ['Arduino Uno', 'HC-SR04', 'Servo.h', 'Continuous-rotation servos'],
      lesson: 'A distance threshold is easiest to understand when I can trace it all the way to the wheels.',
      paragraphs: [
        'I wanted a small Arduino car to steer around obstacles on its own. I gave it an HC-SR04 up front and two continuous-rotation servos to move the wheels.',
        'The useful part of the echo is how long it takes to come back. My sketch sends a short trigger pulse, measures the echo and converts the round-trip time to centimetres.',
        'I made ten centimetres the dividing line. When the reading drops below it, the sketch changes one servo command while keeping the other the same, giving the car a way to turn away.',
        'I’d try mounting the sensor so it can swivel and scan a wider area. That would give the car a little more to go on than the distance straight ahead.'
      ]
    },
    { slug: 'keeping-to-the-line', date: '2025-07-01', category: 'Hardware', title: 'Keeping to the line', project: 4,
      mood: 'Tuning the turns',
      tools: ['Arduino Uno', 'C++', 'Infrared sensors', 'Motor shield', 'DC motors'],
      lesson: 'Following a line comes down to how well the wheels respond to each small drift.',
      paragraphs: [
        'At the University of Toronto’s CREATE Engineering Summer Program, my team built a robot that could follow a marked track. The infrared sensors underneath it could tell the dark line from the lighter surface around it.',
        'The contrast gave me something to work with, but the wheels still had to answer for it. I wrote the C++ logic that translated those readings into speed adjustments for four DC motors.',
        'I led our four-person team as we integrated the sensors and motor shield with our custom chassis and troubleshot electrical and mechanical issues. We tuned the PID-style feedback for speed and alignment, and got a 38-second course run.',
        'I’d like to spend another pass on sharp corners. They’re a good place to try smoother steering and see how it changes the way the robot follows the track.'
      ]
    },
    { slug: 'mooncake-on-two-wheels', date: '2026-11-01', dateLabel: 'November 2026', category: 'Design', title: 'Mooncake on two wheels', project: 0,
      mood: 'Finals mode',
      tools: ['Airless wheels', 'Nickel-titanium spokes', 'Spring-applied hub brakes', 'Hip harness'],
      lesson: 'On the Moon, I still have to design for the load’s inertia, even when its weight is lower.',
      paragraphs: [
        'My teammate Aarav and I designed a lunar rescue litter for one crewmate to tow without a rover. We started with an Earth rescue setup that uses a single pneumatic wheel and depends on help with side-to-side balance.',
        'A fully suited astronaut needs room for a life-support backpack, and a single rescuer has to manage the load on slopes. We proposed two airless wheels on a wide track, a low bed with backpack clearance and spring-applied brakes to hold it still.',
        'I presented Mooncake to the competition lead on the first day of finals and to industry professionals on the second. We competed as Bad Boys and won the McMaster Re-Engineering finals.',
        'Lower lunar gravity helps with weight, but the load still has the same mass and inertia. I’d want to test how the low bed and wide track handle tipping before counting on that geometry in a rescue.'
      ]
    }
  ]
};

