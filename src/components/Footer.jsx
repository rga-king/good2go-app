export default function Footer() {
  return (
    <footer>
      <p>
        GOOD2GO is a personal project from&nbsp;
        <a
          href='https://hapistax.netlify.app'
          target='_blank'
          rel='noreferrer noopener'
        >
          <HapistaxLogo />
        </a>
      </p>
    </footer>
  );
}

function HapistaxLogo() {
  return (
    <span className='hapistax'>
      <span>HAP</span>
      <span className='i'>i</span>
      <span>STAX</span>
    </span>
  );
}
