// components/LogoBar.tsx
import Image from 'next/image';
import styled from 'styled-components';

const LogoContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

const Text = styled.span`
  color: white;
  font-size: 1.3rem;
  font-weight: 700;
  letter-spacing: 0.5px;
`;

export default function LogoBar() {
  return (
    <LogoContainer>
      <Image
        src="/images/hdfc-bank-logo.png"
        alt="HDFC Bank"
        width={32}
        height={32}
        priority
      />
      <Text>GenBI</Text>
    </LogoContainer>
  );
}

// import Image from 'next/image';
// import styled from 'styled-components';

// const Text = styled.span`
//   color: white;
//   font-size: 1.25rem;
//   font-weight: 600;
//   margin-left: 8px;
// `;

// export default function LogoBar() {
//   return (
//     <div className="flex items-center space-x-3">
//       <Image
//         src="/images/hdfc-bank-logo.png"
//         alt="HDFC Bank"
//         width={30}
//         height={30}
//         priority
//       />
//       <Text>GenBI</Text>
//     </div>
//   );
// }
