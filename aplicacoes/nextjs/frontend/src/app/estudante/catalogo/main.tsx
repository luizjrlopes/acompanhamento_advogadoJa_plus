import MainContainer from '@/app/components/layouts/MainContainer';
import CourseList from '@/app/components/CourseList';
import {EducationSectionHead} from '@/app/styles/education';

export default function Main(){return <MainContainer postHome title="Catálogo de cursos" variant="list">
  <EducationSectionHead><h2>Encontre seu próximo curso</h2><p>Conheça os cursos no aplicativo. Aulas, materiais, módulos e progresso ficam na The Members.</p></EducationSectionHead>
  <CourseList/>
</MainContainer>}
