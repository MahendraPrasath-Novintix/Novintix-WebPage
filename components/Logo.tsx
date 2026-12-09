export default function Logo({ height = 32 }: { height?: number }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src="/assets/novintix-logo-white.png" alt="NovintiX" style={{ height, width: "auto", display: "block" }} />
  );
}