const input = document.getElementById("input");
const output = document.getElementById("output");

function print(text) {
  output.innerHTML += text + "<br>";
}

function handleCommand(cmd) {
  if (cmd === "help") {
    print("Commands: whoami, projects, skills, story, contact");
  }

  else if (cmd === "whoami") {
    print("I am a curious passionate student with constant genuine ambition to grow and learn new things. I like playing the piano, kickboxing and Yu-Gi oh cards. I absolutely love them!");
  }

  else if (cmd === "projects") {
    print("1. Study App");
    print("2. Simple Game");
    print("3. Portfolio Website");
    print("4. Data Analysis with Python");
    print("5. School Official Website");
    print("6. AI Water Potability Classifier using Kaggle, Python, and Scikit-learn made with adam optimizer and binary classification.");
    print("7. AI Handwritten Digit Recognition using Python, TensorFlow, and Keras with a convolutional neural network architecture achieving 98% accuracy on the MNIST dataset.");
    print("8. Mental Health Chatbot using Python and Natural Language Processing (NLP) techniques to provide support and resources for mental health issues.");
    print("9. Dual Axis solar powered sterling engine for electricity generation using solar energy and a sterling engine design to convert thermal energy into mechanical energy, which is then converted into electrical energy.");
    print("10. Climate Change predictor using QML");
  }

  else if (cmd === "skills") {
    print("HTML, CSS, JavaScript, Python");
  }

  else if (cmd === "story") {
    print("I started learning programming online and built my skills step by step. My passion for Computer science and engineering started when I was 7. I started building robots with lego, then years later I entered FLL competition securing 2nd place. Afterwards, I'm mentoring in my school currently almost 20 students in data science, helping 200 students write their first research paper. ");
  }

  else if (cmd === "contact") {
    print("Email: janamo1112008@email.com");
    print("GitHub: github.com/bettercalljane");
  }

   else if (cmd === "honors") {
    print("1. 2nd place in FLL competition");
    print("2. 3rd place in FII NexHax hackathon");
    print("3. 1st place in EISTF");
    print("4. 3rd place in Tech Innovation AASTMT");
    print("5. 2nd place in Qhack Alexandria");
  }

  else if (cmd === "competitions") {
    print("FLL competition");
    print("FII NexHax hackathon");
    print("EISTF");
    print("Tech Innovation AASTMT '26");
    print("Qhack Alexandria");
    print("ECPC'25");
    print("EYCC'25");
    print("IYMC'25");
    print("IYM'26 Finalist");
  }

  // HELP
  if (cmd === "help") {
    print("Available commands:");
    print("whoami, story, projects, skills, future");
    print("honors, contact");
    print("clear, secret");
  }

  // WHOAMI
  else if (cmd === "whoami") {
    print("Name: Jane");
    print("Location: Egypt");
    print("Status: Student | Self-taught developer");
    print("Mission: Using code to solve real-world problems");
  }

  // SKILLS
  else if (cmd === "skills") {
    print("Beginner: C++");
    print("Intermediate: Python, JavaScript");
    print("Currently Learning: Advanced Web Development");
  }

  // FUTURE
  else if (cmd === "future") {
    print("Goal: Study Computer Science abroad.");
    print("Interest: AI, Software Engineering");
    print("Vision: Build impactful tools for students.");
  }

  // CHALLENGES
  else if (cmd === "challenges") {
    print("Learning programming without formal classes.");
    print("Debugging problems independently.");
    print("Balancing school and self-learning.");
  }
  // SECRET
  else if (cmd === "secret") {
    print("Accessing hidden file...");
    setTimeout(() => {
      print('"Curiosity is what got you here."');
    }, 500);
  }

  // CLEAR
  else if (cmd === "clear") {
    clearTerminal();
  }

  else {
    print("Command not found");
  }
}

input.addEventListener("keydown", function(e) {
  if (e.key === "Enter") {
    const cmd = input.value.trim();
    print("> " + cmd);
    handleCommand(cmd);
    input.value = "";
  }
});

