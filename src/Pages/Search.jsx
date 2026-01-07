import SearchBar from "../components/SearchBar";
import UserGrid from "../components/UserGrid";
import "../../css/utilities.css";

export default function Search() {
  return (
    <section>
      <SearchBar placeholder="Search for roommates..." />;
      <UserGrid />
    </section>
  );
}
