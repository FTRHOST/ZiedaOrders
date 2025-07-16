
export function Footer() {
  return (
    <footer className="w-full border-t border-border/40 bg-background/95">
      <div className="container flex items-center justify-center py-6">
        <p className="text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} Zieda Orders. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
