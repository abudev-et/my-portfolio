import React from "react";
import '@fortawesome/free-regular-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faReact, faDocker, faPython } from '@fortawesome/free-brands-svg-icons';
import { faBullseye, faRocket, faLightbulb, faUserGraduate, faChartLine, faPuzzlePiece } from '@fortawesome/free-solid-svg-icons';


import Chip from '@mui/material/Chip';
import '../assets/styles/Expertise.scss';

const labelsFirst = [
    "Nextjs",
    "React",
    "TypeScript",
    "JavaScript",
    "HTML5",
    "CSS3",
    "Firebase",
    "Supabase",
    "MySQL",
    "MongoDB",
];

const labelsSecond = [
    "OpenAI",
    "GitHub",
    "Bots",
    "AWS",
    "Vercel",
    "Cpanels",
    "Snowflake",
    "Extensions",
    "Shopify",
    "Selenium",
];

const labelsThird = [
    "OpenAI",
    "Groq",
    "LangChain",
    "Qdrant",
    "Hugging Face",
    "LlamaIndex",
    "Streamlit",
];

function Expertise() {
    return (
    <div className="container" id="expertise">
        <div className="skills-container">
            <h1>About me</h1>
            <div className="skills-grid">
                <div className="skill">
                    <FontAwesomeIcon icon={faReact} size="3x"/>
                    <h3>Full Stack Web Development</h3>
                    <p>After passing out my High School, I decided to pursue my passion for programming. I enrolled in a coding bootcamp and learned full-stack web development. My favorite part of programming is the problem-solving aspect. I love the feeling of finally figuring out a solution to a problem. My core stack is React, Next.js, Node.js, and MySQL. I am also familiar with TypeScript and Prisma. I am always looking to learn new technologies. I am currently looking for a full-time position as a software developer.</p>
                    <div className="flex-chips">
                        <span className="chip-title">Tech stack:</span>
                        {labelsFirst.map((label, index) => (
                            <Chip key={index} className='chip' label={label} />
                        ))}
                    </div>
                </div>

                <div className="skill">
                    <FontAwesomeIcon icon={faPuzzlePiece} size="3x"/>
                    <h3>Solving Problems</h3>
                    <p>I currently work with small businesses and private clients to solve their problems through simple systems and automation. I enjoy tackling real challenges in my community while creating profitable solutions.
This year, I’ve successfully completed several projects that have satisfied my clients and helped them achieve their goals.</p>
                    <div className="flex-chips">
                        <span className="chip-title">Tech stack:</span>
                        {labelsSecond.map((label, index) => (
                            <Chip key={index} className='chip' label={label} />
                        ))}
                    </div>
                </div>

                <div className="skill">
                    <FontAwesomeIcon icon={faRocket} size="3x"/>
                    <h3>Career Vision</h3>
                    <p>I am dedicated to continuous professional growth. My goal is to acquire new skills, collaborate with experienced professionals, and contribute to impactful, large-scale projects. Through consistent learning and teamwork, I aim to strengthen my expertise and build a lasting career in this field.</p>
                    {/* <div className="flex-chips">
                        <span className="chip-title">Tech stack:</span>
                        {labelsThird.map((label, index) => (
                            <Chip key={index} className='chip' label={label} />
                        ))}
                    </div> */}
                </div>
            </div>
        </div>
    </div>
    );
}

export default Expertise;