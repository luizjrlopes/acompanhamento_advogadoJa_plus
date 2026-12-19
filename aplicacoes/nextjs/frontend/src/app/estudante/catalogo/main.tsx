import MainContainer from '@/app/components/layouts/MainContainer';import CourseList from '@/app/components/CourseList';
 export default function Main(){return <MainContainer title="Catálogo de cursos" variant="list"><CourseList startedOnly={false}/></MainContainer>;}
