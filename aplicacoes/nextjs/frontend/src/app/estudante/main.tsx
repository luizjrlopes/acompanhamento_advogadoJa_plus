import MainContainer from '@/app/components/layouts/MainContainer';
import {EducationHero,EducationEyebrow,EducationActions,EducationLink,EducationOutline,EducationSection,EducationSectionHead,CourseGrid,CourseCard,CourseTag,CourseCardLink} from '@/app/styles/education';

export default function Main(){return <MainContainer title="Área Estudante" variant="dashboard">
  <EducationHero>
    <EducationEyebrow>Cursos na The Members</EducationEyebrow>
    <h2>Seu próximo passo na prática jurídica</h2>
    <p>Explore os cursos por aqui. Ao escolher um curso, o acesso às aulas e aos materiais acontece na The Members.</p>
    <EducationActions><EducationLink href="/estudante/catalogo">Explorar catálogo →</EducationLink><EducationOutline href="/estudante/meus-cursos">Meus cursos</EducationOutline></EducationActions>
  </EducationHero>
  <EducationSection>
    <EducationSectionHead><h2>Como funciona</h2><p>Uma jornada simples, do plano ao conteúdo.</p></EducationSectionHead>
    <CourseGrid>
      <CourseCard><CourseTag>01 · Descubra</CourseTag><h3>Encontre seu curso</h3><p>Veja as opções disponíveis no catálogo e escolha o assunto que interessa a você.</p><CourseCardLink href="/estudante/catalogo">Ver catálogo →</CourseCardLink></CourseCard>
      <CourseCard><CourseTag>02 · Acesse</CourseTag><h3>Confira seu plano</h3><p>A contratação do plano Estudante acontece aqui no aplicativo. O acesso depende da elegibilidade.</p><CourseCardLink href="/planos">Ver planos →</CourseCardLink></CourseCard>
      <CourseCard><CourseTag>03 · Estude</CourseTag><h3>Continue na The Members</h3><p>Vídeos, materiais, módulos e progresso ficam na plataforma de cursos.</p><CourseCardLink href="/estudante/meus-cursos">Meus cursos →</CourseCardLink></CourseCard>
    </CourseGrid>
  </EducationSection>
</MainContainer>}
