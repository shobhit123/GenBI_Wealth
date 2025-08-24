// components/HeaderBar.tsx
import { useRouter } from 'next/router';
import { Button, Layout, Space } from 'antd';
import styled from 'styled-components';
import LogoBar from '@/components/LogoBar';
import { Path } from '@/utils/enum';
import Deploy from '@/components/deploy/Deploy';

const { Header } = Layout;

const StyledButton = styled(Button)<{ $active?: boolean }>`
  background: ${(props) =>
    props.$active ? 'rgba(255, 255, 255, 0.25)' : 'transparent'};
  font-weight: ${(props) => (props.$active ? 700 : 500)};
  color: white;
  border: none;
  border-radius: 20px;
  transition: all 0.2s ease-in-out;

  &:hover,
  &:focus {
    background: ${(props) =>
      props.$active ? 'rgba(255, 255, 255, 0.35)' : 'rgba(255, 255, 255, 0.1)'};
    color: white;
  }
`;

const StyledHeader = styled(Header)`
  height: 60px;
  padding: 0 24px;
  background: #ED232A;
  display: flex;
  align-items: center;
  justify-content: space-between;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
`;

const NavButtons = styled(Space)`
  display: flex;
  gap: 12px;
`;

export default function HeaderBar() {
  const router = useRouter();
  const { pathname } = router;
  const showNav = !pathname.startsWith(Path.Onboarding);
  const isModeling = pathname.startsWith(Path.Modeling);

  return (
    <StyledHeader>
      <LogoBar />
      {showNav && (
        <NavButtons>
          <StyledButton
            shape="round"
            size="middle"
            $active={pathname.startsWith(Path.Home)}
            onClick={() => router.push(Path.Home)}
          >
            Home
          </StyledButton>
          <StyledButton
            shape="round"
            size="middle"
            $active={pathname.startsWith(Path.Modeling)}
            onClick={() => router.push(Path.Modeling)}
          >
            Modeling
          </StyledButton>
          <StyledButton
            shape="round"
            size="middle"
            $active={pathname.startsWith(Path.Knowledge)}
            onClick={() => router.push(Path.KnowledgeQuestionSQLPairs)}
          >
            Knowledge
          </StyledButton>
          <StyledButton
            shape="round"
            size="middle"
            $active={pathname.startsWith(Path.APIManagement)}
            onClick={() => router.push(Path.APIManagementHistory)}
          >
            API
          </StyledButton>
        </NavButtons>
      )}
      {isModeling && <Deploy />}
    </StyledHeader>
  );
}

// import { useRouter } from 'next/router';
// import { Button, Layout, Space } from 'antd';
// import styled from 'styled-components';
// import LogoBar from '@/components/LogoBar';
// import { Path } from '@/utils/enum';
// import Deploy from '@/components/deploy/Deploy';

// const { Header } = Layout;

// const StyledButton = styled(Button)<{ $isHighlight: boolean }>`
//   background: ${(props) =>
//     props.$isHighlight ? 'rgba(255, 255, 255, 0.20)' : 'transparent'};
//   font-weight: ${(props) => (props.$isHighlight ? '700' : 'normal')};
//   border: none;
//   color: var(--gray-1);

//   &:hover,
//   &:focus {
//     background: ${(props) =>
//       props.$isHighlight
//         ? 'rgba(255, 255, 255, 0.20)'
//         : 'rgba(255, 255, 255, 0.05)'};
//     color: var(--gray-1);
//   }
// `;

// const StyledHeader = styled(Header)`
//   height: 48px;
//   border-bottom: 1px solid var(--gray-5);
//   background: var(--red-10);
//   padding: 10px 16px;
// `;

// export default function HeaderBar() {
//   const router = useRouter();
//   const { pathname } = router;
//   const showNav = !pathname.startsWith(Path.Onboarding);
//   const isModeling = pathname.startsWith(Path.Modeling);

//   return (
//     <StyledHeader>
//       <div
//         className="d-flex justify-space-between align-center"
//         style={{ marginTop: -2 }}
//       >
//         <Space size={[48, 0]}>
//           <LogoBar />
//           {showNav && (
//             <Space size={[16, 0]}>
//               <StyledButton
//                 shape="round"
//                 size="small"
//                 $isHighlight={pathname.startsWith(Path.Home)}
//                 onClick={() => router.push(Path.Home)}
//               >
//                 Home
//               </StyledButton>
//               <StyledButton
//                 shape="round"
//                 size="small"
//                 $isHighlight={pathname.startsWith(Path.Modeling)}
//                 onClick={() => router.push(Path.Modeling)}
//               >
//                 Modeling
//               </StyledButton>
//               <StyledButton
//                 shape="round"
//                 size="small"
//                 $isHighlight={pathname.startsWith(Path.Knowledge)}
//                 onClick={() => router.push(Path.KnowledgeQuestionSQLPairs)}
//               >
//                 Knowledge
//               </StyledButton>
//               <StyledButton
//                 shape="round"
//                 size="small"
//                 $isHighlight={pathname.startsWith(Path.APIManagement)}
//                 onClick={() => router.push(Path.APIManagementHistory)}
//               >
//                 API
//               </StyledButton>
//             </Space>
//           )}
//         </Space>
//         {isModeling && (
//           <Space size={[16, 0]}>
//             <Deploy />
//           </Space>
//         )}
//       </div>
//     </StyledHeader>
//   );
// }
