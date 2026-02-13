import Link from 'next/link';
import { styled }  from 'styled-components';

 const Nav = styled.nav`
   display: flex;
   align-items: center;
   justify-content: space-between;
   color: #242a2e;
  `;

  const UL = styled.ul`
    list-style: none;
    display: flex;
    justify-content: end;
    align-items: start;
    gap: 4rem;
  `;

  const LI = styled.li`
    font-size: 3.2rem;
    color: yellow;
  `;


function PageNav() {
    return (
      <Nav>
            <UL>
            <LI>
            <Link href='qibla/page'>
            Qibla
            </Link>          
            </LI>

            <LI>
            <Link href='../time/page'>
            Time
           </Link>
            </LI>
           </UL>
         </Nav>
    );
}

export default PageNav;
