
import React from 'react';
import { PageHeader } from './components/PageHeader';
import { PageFooter } from './components/PageFooter';
import { Page1 } from './components/pages/Page1';
import { Page2 } from './components/pages/Page2';
import { Page3 } from './components/pages/Page3';
import { Page4 } from './components/pages/Page4';
import { Page5 } from './components/pages/Page5';
import { Page6 } from './components/pages/Page6';
import { Page7 } from './components/pages/Page7';
import { Page8 } from './components/pages/Page8';

const App: React.FC = () => {
  return (
    <div className="min-h-screen py-10">
      {/* Contenedor principal de la Bitácora */}
      <main className="flex flex-col items-center">
        
        {/* Página 1 */}
        <section className="a4-page flex flex-col">
          <PageHeader />
          <Page1 />
          <PageFooter />
        </section>

        {/* Página 2 */}
        <section className="a4-page flex flex-col">
          <PageHeader />
          <Page2 />
          <PageFooter />
        </section>

        {/* Página 3 */}
        <section className="a4-page flex flex-col">
          <PageHeader />
          <Page3 />
          <PageFooter />
        </section>

        {/* Página 4 */}
        <section className="a4-page flex flex-col">
          <PageHeader />
          <Page4 />
          <PageFooter />
        </section>

        {/* Página 5 */}
        <section className="a4-page flex flex-col">
          <PageHeader />
          <Page5 />
          <PageFooter />
        </section>

        {/* Página 6 */}
        <section className="a4-page flex flex-col">
          <PageHeader />
          <Page6 />
          <PageFooter />
        </section>

        {/* Página 7 */}
        <section className="a4-page flex flex-col">
          <PageHeader />
          <Page7 />
          <PageFooter />
        </section>

        {/* Página 8 */}
        <section className="a4-page flex flex-col">
          <PageHeader />
          <Page8 />
          <PageFooter />
        </section>

      </main>
    </div>
  );
};

export default App;
