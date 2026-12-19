import MainContainer from '@/app/components/layouts/MainContainer';import CourseList from '@/app/components/CourseList';
 export default function Main(){return <MainContainer title="Meus cursos" variant="list"><CourseList startedOnly={true}/></MainContainer>;}
