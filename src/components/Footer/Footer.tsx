import { useEffect, useState } from "react";
import { Copyright } from "../Copyright/Copyright";
import './Footer.css'

const dateFormatter = new Intl.DateTimeFormat('nb-NO', {
  dateStyle: 'short',
  timeStyle: 'short',
});

export const Footer = function() {
  const [now, setNow] = useState(() => new Date());

    useEffect(() => {
    const intervalId = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(intervalId);
  }, []);

  return (
    <footer>
      <span className="date">{dateFormatter.format(now)}</span>
      <Copyright />
    </footer>
  );
}