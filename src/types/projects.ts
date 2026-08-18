export interface ProjectsCategories {
  id: number;
  value: string;
  title: string;
}

export interface Project {
  id: number,
  title: string,
  description: string,
  technologies: Array<string>,
  category: string,
  image: string
}

