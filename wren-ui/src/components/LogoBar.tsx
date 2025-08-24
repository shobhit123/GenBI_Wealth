import Image from 'next/image';
import HDFCLogo from "../assets/hdfc_logo.png"; 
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
      <Image src={HDFCLogo} alt="HDFC Bank" width={32} height={32} priority />
      <Text>GenBI</Text>
    </LogoContainer>
  );
}
