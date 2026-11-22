export function ErrorNote({ message }: { message: string }) {
  return message ? (
    <p className="note error" role="alert">
      {message}
    </p>
  ) : null;
}

export function OkNote({ children }: { children: React.ReactNode }) {
  return (
    <p className="note ok" role="status">
      {children}
    </p>
  );
}
