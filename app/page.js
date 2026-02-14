import './module.css';
import Link from 'next/link';

export default function Page() {
  return (
    <div className='DivStyle'>
      <h1 className='Heading'>
        Welcome to Salaty
      </h1>

      <p className='Text'>
        Your prayer times and Qibla direction companion
      </p>

        <div className='NavItem'>
        <Link href='/'>
        <div className='StyledLink'>
        Home
        </div>
        </Link>
        
        <Link href='/time'>
        <div className='StyledLink'>
        Time
        </div>
        </Link>

        <Link href='/qibla'>
        <div className='StyledLink'>
        Qibla
        </div>
        </Link>
          </div>
    </div>
  );
}



