import com.onthegomap.planetiler.Planetiler;
import com.onthegomap.planetiler.config.Arguments;
import org.openmaptiles.OpenMapTilesProfile;
import java.nio.file.Path;

public class Roads {
  public static void main(String[] args) throws Exception {
    var runner = Planetiler.create(Arguments.fromArgs(args));
    runner.setProfile(new OpenMapTilesProfile(runner))
      .addOsmSource(OpenMapTilesProfile.OSM_SOURCE, Path.of("input.osm.pbf"))
      .setOutput("roads.mbtiles").run();
  }
}
