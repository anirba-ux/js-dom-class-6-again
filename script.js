const users = [
  {
    fullname: "Arjun Mehta",
    image: "https://images.unsplash.com/photo-1497316730643-415fac54a2af?q=80&w=464&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    profession: "Software Engineer",
    description: "Full-stack developer with strong experience in JavaScript and cloud technologies.",
    tags: ["JavaScript", "Full-Stack", "AWS", "Node.js"]
  },
  {
    fullname: "Riya Sharma",
    image: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    profession: "Graphic Designer",
    description: "Creates visually engaging designs and brand identities with a minimalist approach.",
    tags: ["Design", "Branding", "Figma", "Creativity"]
  },
  
  {
    fullname: "Neha Kapoor",
    image: "https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    profession: "Content Writer",
    description: "Writes engaging blogs, scripts, and social media content for multiple brands.",
    tags: ["Writing", "Content", "Blogging", "Storytelling"]
  },
  {
    fullname: "Vikram Singh",
    image: "https://images.unsplash.com/photo-1729157661483-ed21901ed892?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    profession: "Photographer",
    description: "Lifestyle and travel photographer capturing real moments and stories.",
    tags: ["Photography", "Travel", "Editing", "Creativity"]
  }
];

var sum = ''

users.forEach(function (elem) {
    sum = sum + ` <div class="card">
            <img src=${elem.image} alt="">
            <h3>${elem.fullname}</h3>
            <h4>${elem.profession}</h4>
            <p>${elem.tags}</p>
        </div>`
})

var main = document.querySelector('main')

main.innerHTML = sum