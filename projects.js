const projects = [
  {
    image: 'assets/creatify.png',
    description: 'A clean, minimal portfolio website built using HTML, CSS Grid, and modern design principles.',
    link: '#'
  },
  {
    image: 'assets/nova.png',
    description: 'AI-powered content creation and analysis tool designed to streamline workflows for students, professionals, and businesses.',
    link: 'https://code-debug-ai-1.preview.emergentagent.com/'
  },
  {
    image: 'assets/citybus.png',
    description: 'A real-time public bus tracking system built using React Native and Firebase, providing commuters with accurate bus locations and arrival predictions.',
    link: 'https://citybus-tracker.preview.vitara.app/?t=1777264293523'
  },
  {
    image: 'assets/blendin.png',
    description: 'A modern professional networking platform designed to connect professionals, facilitate skill-based collaboration, and simplify the job search process.',
    link: 'https://app.base44.com/apps/6927dc1f47bd2ec4ff3004f8/editor/preview'
  },
  {
    image: 'assets/projects/project5.jpg',
    description: 'Under development',
    link: '#'
  },
  {
    image: 'assets/projects/project6.jpg',
    description: 'Under development',
    link: '#'
  }
];

const items = document.querySelectorAll('.project-item');
const image = document.getElementById('project-image');
const description = document.getElementById('project-description');
const link = document.getElementById('project-link');

items.forEach(item => {
  item.addEventListener('click', () => {
    items.forEach(i => i.classList.remove('active'));
    item.classList.add('active');

    const index = item.dataset.project;
    image.src = projects[index].image;
    description.textContent = projects[index].description;
    link.href = projects[index].link;
  });
});
