import React from 'react'
import {
    Tabs,
    TabsHeader,
    TabsBody,
    Tab,
    TabPanel,
} from "@material-tailwind/react";
import { SectionWrapper } from '../../hoc';
import './InfiniteScrollAnimation.css'
import { styles } from '../../styles';
import AnimatedText from '../AnimatedText/AnimatedText';


const CardTab = () => {

    const data = [
        {
            label: "Programming Languages",
            value: "programming",
            items: ['JavaScript', 'TypeScript', 'Java', 'Python', 'C#'],
        },
        {
            label: "Frameworks & Libraries",
            value: "frameworks",
            items: [
                'Angular',
                'Next JS',
                'React JS',
                'Vue.js',
                'Tailwind CSS',
                'Node.js',
                'Express',
                'React Three Fiber',
                'Java Spring',
                '.NET Core/ASP.NET Core',
                'ECharts'
            ],
        },
        {
            label: "Certifications",
            value: "certifications",
            items: ['AWS Certified DevOps Engineer – Professional', 'Microsoft Certified: Azure Solutions Architect Expert', 
                'Microsoft Certified: Azure Administrator Associate', 'Microsoft Certified: Azure AI Engineer Associate'],
        },
        {
            label: "Cloud Services",
            value: "cloud",
            items: [
                '(EC2, S3, RDS, Lambda, VPC, CloudFront, Route 53, ECR) in AWS',
                '(Amplify, GuardDuty, Macie, CloudWatch, EventBridge) in AWS',
                '(Beanstalk, Cloudformation, SNS, Kinesis, QuickSight) in AWS',
                '(Virtual Machine, Blob Storage, SQL database, Azure Function) in Azure',
                '(Virtual Network, Azure DNS, CDN, Azure App Service) in Azure',
                '(Azure Resource Manager (ARM) Templates, Azure Event Hubs) in Azure'
            ],
        },
        {
            label: "Version Control & Tools",
            value: "version-control",
            items: ['Git', 'GitHub', 'GitLab', 'VS Code', 'Jira', 'Figma', 'Google Docs'],
        }
    ];

    const TAGS = [
        'JavaScript','TypeScript', 'React.js', 'Vue.js', 'Angular v11', 'TailWindCSS', 'MERN Stack', 'MySQL', 'MongoDB', 'Node.js', 'Express', 'Python', 'C#', 'Machine Learning', 'Java'
    ];

    const DURATION = 55000;
    const ROWS = 2;
    const TAGS_PER_ROW = 12;

    const random = (min, max) => Math.floor(Math.random() * (max - min)) + min;
    const shuffle = (arr) => [...arr].sort(() => 0.5 - Math.random());

    const InfiniteLoopSlider = ({ children, duration, reverse = false }) => {
        return (
            <div className='loop-slider' style={{
                '--duration': `${duration}ms`,
                '--direction': reverse ? 'reverse' : 'normal'
            }}>
                <div className='inner'>
                    {children}
                    {children}
                </div>
            </div>
        );
    };

    const Tag = ({ text }) => (
        <div className='tag'>
            {/* <span>#</span> */}
            {text}
        </div>
    );

    return (
        <>
            <div>
                <header>
                    <div className="mb-4 text-4xl">
                        <AnimatedText text={'My Tech Stack'} />
                    </div>
                    <span className={`${styles.sectionSubText} `}>Constantly learning new skills</span>
                </header>
                <div className="flex justify-center">
                    <div className='tag-list'>

                        {[...new Array(ROWS)].map((_, i) => (
                            <InfiniteLoopSlider key={i} duration={random(DURATION - 5000, DURATION + 5000)} reverse={i % 2}>
                                {shuffle(TAGS).slice(0, TAGS_PER_ROW).map(tag => (
                                    <Tag text={tag} key={tag} />
                                ))}
                            </InfiniteLoopSlider>
                        ))}
                        <div className='fade' />
                    </div>
                </div>
            </div>


            {/* TABS START FROM HERE */}
            <div className="max-w-screen-xl mx-auto mt-5 p-6 ">
                <Tabs value="programming" className='mt-10'>
                    <TabsHeader className="flex flex-wrap justify-center">
                        {data.map(({ label, value }) => (
                            <Tab key={value} value={value} className='font-bold'>
                                {label}
                            </Tab>
                        ))}
                    </TabsHeader>
                    <TabsBody
                        animate={{
                            initial: { opacity: 0, y: -250 },
                            mount: { opacity: 1, y: 0 },
                            unmount: { opacity: 0, y: 250 },
                        }}
                        className='mt-6 mb-6'>
                        {data.map(({ value, items }) => (
                            <TabPanel key={value} value={value} className='flex justify-center'>
                                <div className='relative w-full px-4 mb-6 max-w-2xl p-4 bg-white border border-gray-200 rounded-lg shadow hover:bg-gray-100 dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700 transition-transform duration-300 ease-in-out transform hover:-translate-y-1 hover:scale-105 flex justify-center'>
                                    <style>
                                        {`
                                            .gradient-border {
                                                position: absolute;
                                                content: '';
                                                top: 0;
                                                left: 0;
                                                width: 100%;
                                                height: 100%;
                                                pointer-events: none;
                                                z-index: -1;
                                                // background: linear-gradient(135deg, #b794f6, #81e6d9, #fbd38d, #f687b3, #a5b4fc, #90cdf4);
                                                background: linear-gradient(45deg, #8257e5, #ff7f50, #ffa500, #da70d6, #00ced1, #3cb371);
                                                background-size: 300% 300%;
                                                animation: gradient-border 3s ease infinite;
                                                border: 2px solid transparent; /* Hide default border */
                                                border-radius: 8px;
                                            }

                                            @keyframes gradient-border {
                                                0% {
                                                background-position: 0% 50%;
                                                }
                                                50% {
                                                background-position: 100% 50%;
                                                }
                                                100% {
                                                background-position: 0% 50%;
                                                }
                                            }
                                            
                                    .glazing-strip {
                                                position: absolute;
                                                top: -6px;
                                                left: -6px;
                                                right: -6px;
                                                bottom: -6px;
                                                border: 6px solid rgba(255, 255, 255, 0.5);
                                                border-radius: 10px;
                                                pointer-events: none;
                                                z-index: -1;
                                                box-shadow: 0 0 6px rgba(255, 255, 255, 0.5);
                                                animation: pulsate 2s infinite;
                                            }

                                            @keyframes pulsate {
                                                0% {
                                                transform: scale(1);
                                                opacity: 0.8;
                                                }
                                                50% {
                                                transform: scale(1.05);
                                                opacity: 1;
                                                }
                                                100% {
                                                transform: scale(1);
                                                opacity: 0.8;
                                                }
                                            }

                                            `}
                                    </style>
                                    <div className='gradient-border glazing-strip rounded-lg'></div>
                                    <p className=' text-white font-bold'>
                                        <ul>
                                            {items.map((item, index) => (
                                                <li key={index} className='flex justify-center py-1'>{item}</li>
                                            ))}
                                        </ul>
                                    </p>
                                </div>
                            </TabPanel>
                        ))}
                    </TabsBody>
                </Tabs>
            </div>
        </>
    )
}

// export default CardTab
export default SectionWrapper(CardTab, "skills");