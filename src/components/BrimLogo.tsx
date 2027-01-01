interface BrimLogoProps {
  size: string;
  className?: string;
}

const CAP = "M295.5 637 A250 250 0 0 1 295.5 387";

const BrimLogo: React.FC<BrimLogoProps> = ({ size, className }) => {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="184 194 636 636"
      fill="none"
      stroke="currentColor"
      xmlns="http://www.w3.org/2000/svg"
    >
      <mask
        id="brim-cap-gap"
        maskUnits="userSpaceOnUse"
        x="184"
        y="194"
        width="636"
        height="636"
      >
        <rect x="184" y="194" width="636" height="636" fill="white" stroke="none" />
        <path d={CAP} stroke="black" strokeWidth="236" strokeLinecap="round" />
      </mask>
      <circle
        cx="512"
        cy="512"
        r="250"
        strokeWidth="116"
        mask="url(#brim-cap-gap)"
      />
      <path d={CAP} strokeWidth="156" strokeLinecap="round" />
    </svg>
  );
};

export default BrimLogo;
