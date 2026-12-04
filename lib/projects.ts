export type Project = {
slug: string;
name: string;
description: string;
};

export const projects: Project[] = [
{
    slug: "portfolio-site",
    name: "Portfolio Site",
    description: "A personal website for presenting my skills, projects, and contact information.",
},
{
    slug: "task-tracker",
    name: "Task Tracker",
    description: "A simple productivity app for organizing assignments and tracking daily progress.",
},
{
    slug: "recipe-book",
    name: "Recipe Book",
    description: "A collection of favorite meals with ingredients and step-by-step instructions.",
},
];
