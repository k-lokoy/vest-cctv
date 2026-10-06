import { ActiveFeed } from "../ActiveFeed/ActiveFeed";
import { Copyright } from "../Copyright/Copyright";
import { Feeds } from "../Feeds/Feeds";
import './Sidebar.css';

export const Sidebar = function() {
  return <section className="sidebar">
    <ActiveFeed />
    <Feeds />
    <Copyright />
  </section>
}