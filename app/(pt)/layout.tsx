import { RootShell, buildMetadata } from '@/lib/root';
import '@/styles/site.css';

export { viewport } from '@/lib/root';
export const metadata = buildMetadata('pt');

export default function Layout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <RootShell locale="pt">{children}</RootShell>;
}
