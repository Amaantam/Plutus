// 'use client';

// import { useEffect, type ReactNode } from 'react';
// import AOS from 'aos';
// import 'aos/dist/aos.css';

// interface AosProps {
//     children: ReactNode;
// }

// export default function Aos({ children }: AosProps) {
//     useEffect(() => {
//         AOS.init({
//             duration: 1200,
//             once: true,
//             offset: 100,
//         });

//         AOS.refresh();
//     }, []);

//     return <>{children}</>;
// }