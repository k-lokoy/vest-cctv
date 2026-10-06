import './Copyright.css'

export const Copyright = function() {
  const year = (new Date).getFullYear();

  return <p className="copyright">Copyright 2022-{year} © Lokøy Design</p>
}