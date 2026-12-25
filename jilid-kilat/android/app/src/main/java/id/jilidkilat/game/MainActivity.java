package id.jilidkilat.game;

import android.os.Bundle;
import androidx.activity.EdgeToEdge;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        EdgeToEdge.enable(this);
        // Tata letak meja kerja dihitung pas satu layar, jadi ukuran teks sistem tidak diterapkan.
        getBridge().getWebView().getSettings().setTextZoom(100);
    }
}
