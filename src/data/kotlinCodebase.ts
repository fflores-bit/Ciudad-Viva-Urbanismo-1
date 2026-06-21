import { CodeFile } from '../types/codebase';

export const kotlinCodebase: CodeFile[] = [
  {
    path: 'app/build.gradle.kts',
    name: 'build.gradle.kts',
    language: 'kotlin',
    category: 'config',
    content: `plugins {
    alias(libs.plugins.android.application)
    alias(libs.plugins.kotlin.android)
    alias(libs.plugins.kotlin.kapt)
    alias(libs.plugins.google.dagger.hilt)
    alias(libs.plugins.google.gms.google.services)
}

android {
    namespace = "mx.tecnm.ciudadviva"
    compileSdk = 34

    defaultConfig {
        applicationId = "mx.tecnm.ciudadviva"
        minSdk = 26
        targetSdk = 34
        versionCode = 1
        versionName = "1.0.0"

        testInstrumentationRunner = "androidx.test.runner.AndroidJUnitRunner"
        vectorDrawables {
            useSupportLibrary = true
        }
    }

    buildTypes {
        release {
            isMinifyEnabled = true
            proguardFiles(
                getDefaultProguardFile("proguard-android-optimize.txt"),
                "proguard-rules.pro"
            )
            signingConfig = signingConfigs.getByName("debug")
        }
    }
    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
    kotlinOptions {
        jvmTarget = "17"
    }
    buildFeatures {
        compose = true
    }
    composeOptions {
        kotlinCompilerExtensionVersion = "1.5.8"
    }
    packaging {
        resources {
            excludes += "/META-INF/{AL2.0,LGPL2.1}"
        }
    }
}

dependencies {
    // Jetpack Compose & Material 3
    implementation(platform(libs.androidx.compose.bom))
    implementation(libs.androidx.compose.ui)
    implementation(libs.androidx.compose.ui.graphics)
    implementation(libs.androidx.compose.ui.tooling.preview)
    implementation(libs.androidx.compose.material3)
    implementation(libs.androidx.navigation.compose)
    implementation(libs.androidx.compose.material.icons.extended)

    // Lifecycle & ViewModel
    implementation(libs.androidx.lifecycle.runtime.compose)
    implementation(libs.androidx.lifecycle.viewmodel.compose)

    // Hilt Dependency Injection
    implementation(libs.google.dagger.hilt)
    kapt(libs.google.dagger.hilt.compiler)
    implementation(libs.androidx.hilt.navigation.compose)

    // Room Database
    implementation(libs.androidx.room.runtime)
    implementation(libs.androidx.room.ktx)
    kapt(libs.androidx.room.compiler)

    // Play Services - Google Maps
    implementation(libs.google.maps.compose)
    implementation(libs.play.services.maps)

    // Firebase (Firestore, Auth, Storage)
    implementation(platform(libs.google.firebase.bom))
    implementation(libs.google.firebase.firestore.ktx)
    implementation(libs.google.firebase.storage.ktx)
    implementation(libs.google.firebase.auth.ktx)

    // Coil for Image Loading & CameraX
    implementation(libs.coil.compose)
    implementation(libs.androidx.camera.camera2)
    implementation(libs.androidx.camera.lifecycle)
    implementation(libs.androidx.camera.view)

    // Unit & UI Testing
    testImplementation(libs.junit)
    androidTestImplementation(libs.androidx.test.ext.junit)
    androidTestImplementation(libs.androidx.test.espresso.core)
    androidTestImplementation(platform(libs.androidx.compose.bom))
    androidTestImplementation(libs.androidx.compose.ui.test.junit4)
    debugImplementation(libs.androidx.compose.ui.tooling)
    debugImplementation(libs.androidx.compose.ui.test.manifest)
}`
  },
  {
    path: 'app/src/main/AndroidManifest.xml',
    name: 'AndroidManifest.xml',
    language: 'xml',
    category: 'config',
    content: `<?xml version="1.0" encoding="utf-8"?>
<manifest xmlns:android="http://schemas.android.com/apk/res/android"
    xmlns:tools="http://schemas.android.com/tools">

    <!-- Permisos requeridos -->
    <uses-permission android:name="android.permission.INTERNET" />
    <uses-permission android:name="android.permission.ACCESS_FINE_LOCATION" />
    <uses-permission android:name="android.permission.ACCESS_COARSE_LOCATION" />
    <uses-permission android:name="android.permission.CAMERA" />
    
    <!-- Soporte para guardar croquis y bitácoras -->
    <uses-permission android:name="android.permission.WRITE_EXTERNAL_STORAGE"
        android:maxSdkVersion="28" />

    <application
        android:name=".CiudadVivaApp"
        android:allowBackup="true"
        android:dataExtractionRules="@xml/data_extraction_rules"
        android:fullBackupContent="@xml/backup_rules"
        android:icon="@mipmap/ic_launcher"
        android:label="@string/app_name"
        android:roundIcon="@mipmap/ic_launcher_round"
        android:supportsRtl="true"
        android:theme="@style/Theme.CiudadViva"
        tools:targetApi="34">
        
        <!-- Google Maps API Key -->
        <meta-data
            android:name="com.google.android.geo.API_KEY"
            android:value="\${googleMapsApiKey}" />

        <activity
            android:name=".MainActivity"
            android:exported="true"
            android:theme="@style/Theme.CiudadViva.NoActionBar">
            <intent-filter>
                <action android:name="android.intent.action.MAIN" />
                <category android:name="android.intent.category.LAUNCHER" />
            </intent-filter>
        </activity>
    </application>

</manifest>`
  },
  {
    path: 'app/src/main/java/mx/tecnm/ciudadviva/MainActivity.kt',
    name: 'MainActivity.kt',
    language: 'kotlin',
    category: 'core',
    content: `package mx.tecnm.ciudadviva

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.material3.*
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.ui.Modifier
import androidx.navigation.compose.rememberNavController
import dagger.hilt.android.AndroidEntryPoint
import kotlinx.coroutines.launch
import mx.tecnm.ciudadviva.ui.navigation.BottomNavigationBar
import mx.tecnm.ciudadviva.ui.navigation.NavigationDrawerContent
import mx.tecnm.ciudadviva.ui.navigation.NavigationHost
import mx.tecnm.ciudadviva.ui.theme.CiudadVivaTheme

@AndroidEntryPoint
class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            CiudadVivaTheme {
                val navController = rememberNavController()
                val drawerState = rememberDrawerState(initialValue = DrawerValue.Closed)
                val scope = rememberCoroutineScope()

                // Envoltura con ModalNavigationDrawer (Material 3)
                ModalNavigationDrawer(
                    drawerState = drawerState,
                    drawerContent = {
                        ModalDrawerSheet {
                            NavigationDrawerContent(
                                navController = navController,
                                onCloseDrawer = { scope.launch { drawerState.close() } }
                            )
                        }
                    }
                ) {
                    Scaffold(
                        modifier = Modifier.fillMaxSize(),
                        topBar = {
                            // TopAppBar elegante con el ícono de Menú para abrir Drawers
                            CenterAlignedTopAppBar(
                                title = { Text("Ciudad Viva - Urbanismo I") },
                                navigationIcon = {
                                    IconButton(onClick = { scope.launch { drawerState.open() } }) {
                                        Icon(
                                            imageVector = Icons.Default.Menu,
                                            contentDescription = "Menú de Navegación"
                                        )
                                    }
                                },
                                colors = TopAppBarDefaults.centerAlignedTopAppBarColors(
                                    containerColor = MaterialTheme.colorScheme.background,
                                    titleContentColor = MaterialTheme.colorScheme.primary
                                )
                            )
                        },
                        bottomBar = {
                            BottomNavigationBar(navController = navController)
                        }
                    ) { innerPadding ->
                        NavigationHost(
                            navController = navController,
                            paddingValues = innerPadding
                        )
                    }
                }
            }
        }
    }
}`
  },
  {
    path: 'app/src/main/java/mx/tecnm/ciudadviva/data/local/entities/LynchElementEntity.kt',
    name: 'LynchElementEntity.kt',
    language: 'kotlin',
    category: 'data',
    content: `package mx.tecnm.ciudadviva.data.local.entities

import androidx.room.Entity
import androidx.room.PrimaryKey
import mx.tecnm.ciudadviva.domain.model.LynchType

@Entity(tableName = "lynch_elements")
data class LynchElementEntity(
    @PrimaryKey(autoGenerate = true) val id: Int = 0,
    val name: String,
    val description: String,
    val type: LynchType, // Enum: SENDA, BORDE, DISTRITO, NODO, HITO
    val latitude: Double,
    val longitude: Double,
    val timestamp: Long = System.currentTimeMillis(),
    val imageUrl: String? = null,
    val isSyncedWithFirebase: Boolean = false
)`
  },
  {
    path: 'app/src/main/java/mx/tecnm/ciudadviva/data/local/dao/UrbanDao.kt',
    name: 'UrbanDao.kt',
    language: 'kotlin',
    category: 'data',
    content: `package mx.tecnm.ciudadviva.data.local.dao

import androidx.room.*
import kotlinx.coroutines.flow.Flow
import mx.tecnm.ciudadviva.data.local.entities.LynchElementEntity

@Dao
interface UrbanDao {
    @Query("SELECT * FROM lynch_elements ORDER BY timestamp DESC")
    fun getAllLynchElements(): Flow<List<LynchElementEntity>>

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun insertLynchElement(element: LynchElementEntity)

    @Delete
    suspend fun deleteLynchElement(element: LynchElementEntity)

    @Query("SELECT * FROM lynch_elements WHERE isSyncedWithFirebase = 0")
    suspend fun getUnsyncedElements(): List<LynchElementEntity>

    @Query("UPDATE lynch_elements SET isSyncedWithFirebase = 1 WHERE id = :id")
    suspend fun markSynced(id: Int)
}`
  },
  {
    path: 'app/src/main/java/mx/tecnm/ciudadviva/data/local/UrbanDatabase.kt',
    name: 'UrbanDatabase.kt',
    language: 'kotlin',
    category: 'data',
    content: `package mx.tecnm.ciudadviva.data.local

import androidx.room.Database
import androidx.room.RoomDatabase
import androidx.room.TypeConverters
import mx.tecnm.ciudadviva.data.local.dao.UrbanDao
import mx.tecnm.ciudadviva.data.local.entities.LynchElementEntity

@Database(
    entities = [LynchElementEntity::class],
    version = 1,
    exportSchema = false
)
@TypeConverters(Converters::class)
abstract class UrbanDatabase : RoomDatabase() {
    abstract fun urbanDao(): UrbanDao
}`
  },
  {
    path: 'app/src/main/java/mx/tecnm/ciudadviva/data/remote/FirebaseManager.kt',
    name: 'FirebaseManager.kt',
    language: 'kotlin',
    category: 'data',
    content: `package mx.tecnm.ciudadviva.data.remote

import android.net.Uri
import com.google.firebase.firestore.FirebaseFirestore
import com.google.firebase.storage.FirebaseStorage
import kotlinx.coroutines.tasks.await
import mx.tecnm.ciudadviva.domain.model.LynchElement
import javax.inject.Inject
import javax.inject.Singleton

@Singleton
class FirebaseManager @Inject constructor(
    private val firestore: FirebaseFirestore,
    private val storage: FirebaseStorage
) {
    suspend fun syncLynchElement(element: LynchElement): String? {
        return try {
            val documentRef = firestore.collection("student_projects")
                .document(element.id.toString())
            documentRef.set(element).await()
            element.id.toString()
        } catch (e: Exception) {
            e.printStackTrace()
            null
        }
    }

    suspend fun uploadCroquis(uri: Uri, studentId: String): String? {
        return try {
            val ref = storage.reference.child("croquis/\${studentId}/\${System.currentTimeMillis()}.png")
            val uploadTask = ref.putFile(uri).await()
            val downloadUrl = ref.downloadUrl.await()
            downloadUrl.toString()
        } catch (e: Exception) {
            e.printStackTrace()
            null
        }
    }
}`
  },
  {
    path: 'app/src/main/java/mx/tecnm/ciudadviva/domain/model/LynchElement.kt',
    name: 'LynchElement.kt',
    language: 'kotlin',
    category: 'domain',
    content: `package mx.tecnm.ciudadviva.domain.model

enum class LynchType {
    SENDA,    // Calles, avenidas, vías de tren (rutas de circulación)
    BORDE,    // Ríos, muros, límites distritales (elementos lineales de ruptura)
    DISTRITO, // Colonias, barrios (áreas con identidad visual o temática)
    NODO,     // Cruceros, plazas, estaciones (puntos estratégicos de decisión)
    HITO      // Monumentos, edificios singulares (puntos de referencia visuales)
}

data class LynchElement(
    val id: Int = 0,
    val name: String,
    val description: String,
    val type: LynchType,
    val latitude: Double,
    val longitude: Double,
    val imageUrl: String? = null,
    val timestamp: Long = System.currentTimeMillis()
)`
  },
  {
    path: 'app/src/main/java/mx/tecnm/ciudadviva/domain/repository/UrbanRepository.kt',
    name: 'UrbanRepository.kt',
    language: 'kotlin',
    category: 'domain',
    content: `package mx.tecnm.ciudadviva.domain.repository

import kotlinx.coroutines.flow.Flow
import mx.tecnm.ciudadviva.domain.model.LynchElement

interface UrbanRepository {
    fun getLynchElements(): Flow<List<LynchElement>>
    suspend fun saveLynchElement(element: LynchElement)
    suspend fun deleteLynchElement(element: LynchElement)
    suspend fun syncWithFirebase()
}`
  },
  {
    path: 'app/src/main/java/mx/tecnm/ciudadviva/ui/theme/Color.kt',
    name: 'Color.kt',
    language: 'kotlin',
    category: 'ui',
    content: `package mx.tecnm.ciudadviva.ui.theme

import androidx.compose.ui.graphics.Color

// Paleta Elegante inspirada en Arquitectura, Concreto y Naturaleza Urbana
val BlueSlateLight = Color(0xFF455A64) // Azul pizarra elegante
val SageGreenLight = Color(0xFF689F38) // Verde urbano biofílico
val ConcreteWhite = Color(0xFFECEFF1)  // Gris claro concreto para fondo
val AsphaltDark = Color(0xFF263238)    // Gris asfalto oscuro para texto y dark mode

val ArchitecturalBlue = Color(0xFF0D47A1) // Azul cianotipo técnico
val Terracotta = Color(0xFFD84315)        // Arcilla/ladrillo terracota para contrastes
val EmeraldParks = Color(0xFF2E7D32)      // Parques metropolitanos
val HazeGray = Color(0xFF78909C)          // Bruma e industria`
  },
  {
    path: 'app/src/main/java/mx/tecnm/ciudadviva/ui/theme/Theme.kt',
    name: 'Theme.kt',
    language: 'kotlin',
    category: 'ui',
    content: `package mx.tecnm.ciudadviva.ui.theme

import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.darkColorScheme
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.Composable

private val DarkColorScheme = darkColorScheme(
    primary = BlueSlateLight,
    secondary = SageGreenLight,
    tertiary = Terracotta,
    background = AsphaltDark,
    surface = AsphaltDark,
    onPrimary = ConcreteWhite,
    onSecondary = AsphaltDark,
    onBackground = ConcreteWhite,
    onSurface = ConcreteWhite
)

private val LightColorScheme = lightColorScheme(
    primary = BlueSlateLight,
    secondary = SageGreenLight,
    tertiary = Terracotta,
    background = ConcreteWhite,
    surface = ConcreteWhite,
    onPrimary = ConcreteWhite,
    onSecondary = ConcreteWhite,
    onBackground = AsphaltDark,
    onSurface = AsphaltDark
)

@Composable
fun CiudadVivaTheme(
    darkTheme: Boolean = isSystemInDarkTheme(), // Por defecto lee el sistema
    content: @Composable () -> Unit
) {
    val colorScheme = if (darkTheme) DarkColorScheme else LightColorScheme

    MaterialTheme(
        colorScheme = colorScheme,
        typography = Typography, // Definido en Type.kt
        content = content
    )
}`
  },
  {
    path: 'app/src/main/java/mx/tecnm/ciudadviva/ui/viewmodel/UrbanViewModel.kt',
    name: 'UrbanViewModel.kt',
    language: 'kotlin',
    category: 'ui',
    content: `package mx.tecnm.ciudadviva.ui.viewmodel

import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import dagger.hilt.android.lifecycle.HiltViewModel
import kotlinx.coroutines.flow.*
import kotlinx.coroutines.launch
import mx.tecnm.ciudadviva.domain.model.LynchElement
import mx.tecnm.ciudadviva.domain.model.LynchType
import mx.tecnm.ciudadviva.domain.repository.UrbanRepository
import javax.inject.Inject

@HiltViewModel
class UrbanViewModel @Inject constructor(
    private val repository: UrbanRepository
) : ViewModel() {

    // Estado del Glosario de Urbanismo
    private val _searchQuery = MutableStateFlow("")
    val searchQuery = _searchQuery.asStateFlow()

    // Elementos de la estructura urbana (Kevin Lynch) locales
    val lynchElements: StateFlow<List<LynchElement>> = repository.getLynchElements()
        .stateIn(
            scope = viewModelScope,
            started = SharingStarted.WhileSubscribed(5000),
            initialValue = emptyList()
        )

    fun onSearchQueryChanged(query: String) {
        _searchQuery.value = query
    }

    fun addLynchElement(name: String, desc: String, type: LynchType, lat: Double, lng: Double) {
        viewModelScope.launch {
            val newElement = LynchElement(
                name = name,
                description = desc,
                type = type,
                latitude = lat,
                longitude = lng
            )
            repository.saveLynchElement(newElement)
        }
    }

    fun deleteLynchElement(element: LynchElement) {
        viewModelScope.launch {
            repository.deleteLynchElement(element)
        }
    }

    fun forceFirebaseSync() {
        viewModelScope.launch {
            repository.syncWithFirebase()
        }
    }
}`
  },
  {
    path: 'app/src/main/java/mx/tecnm/ciudadviva/ui/screens/LynchScreen.kt',
    name: 'LynchScreen.kt',
    language: 'kotlin',
    category: 'ui',
    content: `package mx.tecnm.ciudadviva.ui.screens

import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import com.google.maps.android.compose.*
import com.google.android.gms.maps.model.LatLng
import mx.tecnm.ciudadviva.domain.model.LynchType
import mx.tecnm.ciudadviva.ui.viewmodel.UrbanViewModel

@Composable
fun LynchScreen(
    viewModel: UrbanViewModel,
    modifier: Modifier = Modifier
) {
    val elements by viewModel.lynchElements.collectAsState()
    var showDialog by remember { mutableStateOf(false) }
    var selectedLatLng by remember { mutableStateOf<LatLng?>(null) }
    
    // Campo del Formulario
    var name by remember { mutableStateOf("") }
    var description by remember { mutableStateOf("") }
    var selectedType by remember { mutableStateOf(LynchType.HITO) }

    Column(modifier = modifier.fillMaxSize()) {
        // Mapa Interactivo de Kevin Lynch con Google Maps Compose
        val cameraPositionState = rememberCameraPositionState {
            position = CameraPosition.fromLatLngZoom(LatLng(19.4326, -99.1332), 12f)
        }

        GoogleMap(
            modifier = Modifier
                .fillMaxWidth()
                .weight(1f),
            cameraPositionState = cameraPositionState,
            onMapClick = { latLng ->
                selectedLatLng = latLng
                showDialog = true
            }
        ) {
            elements.forEach { element ->
                Marker(
                    state = MarkerState(position = LatLng(element.latitude, element.longitude)),
                    title = element.name,
                    snippet = "\${element.type}: \${element.description}"
                )
            }
        }

        // Lista inferior de elementos capturados
        Text(
            text = "Elementos Identificados en Campo (\${elements.size})",
            style = MaterialTheme.typography.titleMedium,
            modifier = Modifier.padding(16.dp)
        )

        LazyColumn(
            modifier = Modifier
                .fillMaxWidth()
                .height(200.dp)
                .padding(horizontal = 16.dp)
        ) {
            items(elements) { item ->
                Card(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(vertical = 4.dp),
                    colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surfaceVariant)
                ) {
                    Column(modifier = Modifier.padding(12.dp)) {
                        Row(horizontalArrangement = Arrangement.SpaceBetween, modifier = Modifier.fillMaxWidth()) {
                            Text(text = item.name, style = MaterialTheme.typography.titleSmall)
                            SuggestionChip(onClick = {}, label = { Text(item.type.name) })
                        }
                        Text(text = item.description, style = MaterialTheme.typography.bodySmall)
                    }
                }
            }
        }
    }

    if (showDialog && selectedLatLng != null) {
        AlertDialog(
            onDismissRequest = { showDialog = false },
            title = { Text("Registrar Hito / Elemento Urbano") },
            text = {
                Column {
                    OutlinedTextField(
                        value = name,
                        onValueChange = { name = it },
                        label = { Text("Nombre del Elemento") },
                        modifier = Modifier.fillMaxWidth()
                    )
                    Spacer(modifier = Modifier.height(8.dp))
                    OutlinedTextField(
                        value = description,
                        onValueChange = { description = it },
                        label = { Text("Descripción / Observación") },
                        modifier = Modifier.fillMaxWidth()
                    )
                    Spacer(modifier = Modifier.height(8.dp))
                    Text("Tipo de Elemento de Lynch:")
                    Row {
                        LynchType.values().forEach { type ->
                            TextButton(onClick = { selectedType = type }) {
                                Text(
                                    text = type.name,
                                    color = if (selectedType == type) MaterialTheme.colorScheme.primary else MaterialTheme.colorScheme.secondary
                                )
                            }
                        }
                    }
                }
            },
            confirmButton = {
                Button(onClick = {
                    viewModel.addLynchElement(
                        name = name,
                        desc = description,
                        type = selectedType,
                        lat = selectedLatLng!!.latitude,
                        lng = selectedLatLng!!.longitude
                    )
                    showDialog = false
                    name = ""
                    description = ""
                }) {
                    Text("Guardar")
                }
            }
        )
    }
}`
  },
  {
    path: 'app/src/main/java/mx/tecnm/ciudadviva/utils/PdfGenerator.kt',
    name: 'PdfGenerator.kt',
    language: 'kotlin',
    category: 'utils',
    content: `package mx.tecnm.ciudadviva.utils

import android.content.Context
import android.graphics.Canvas
import android.graphics.Color
import android.graphics.Paint
import android.graphics.pdf.PdfDocument
import java.io.File
import java.io.FileOutputStream

object PdfGenerator {
    fun generateProjectPdf(
        context: Context,
        projectName: String,
        fundamentacion: String,
        planeacion: String,
        ejecucion: String,
        elementsCount: Int,
        onSuccess: (File) -> Unit,
        onError: (Exception) -> Unit
    ) {
        try {
            val pdfDocument = PdfDocument()
            val myPageInfo = PdfDocument.PageInfo.Builder(595, 842, 1).create() // A4 Size
            val myPage = pdfDocument.startPage(myPageInfo)
            val canvas: Canvas = myPage.canvas

            val paintTitle = Paint().apply {
                color = Color.BLACK
                textSize = 20f
                isFakeBoldText = true
            }

            val paintBody = Paint().apply {
                color = Color.DKGRAY
                textSize = 12f
            }

            canvas.drawText("CIUDAD VIVA - REPORT OF URBANISMO I", 50f, 50f, paintTitle)
            canvas.drawText("Proyecto de Asignatura: \$projectName", 50f, 90f, paintBody)
            canvas.drawText("Elementos Kevin Lynch Identificados: \$elementsCount", 50f, 120f, paintBody)
            
            canvas.drawText("1. Fundamentación:", 50f, 160f, paintTitle)
            val wrappedFund = if (fundamentacion.length > 60) fundamentacion.take(60) + "..." else fundamentacion
            canvas.drawText(wrappedFund, 70f, 190f, paintBody)

            canvas.drawText("2. Planeación Estratégica:", 50f, 230f, paintTitle)
            val wrappedPlan = if (planeacion.length > 60) planeacion.take(60) + "..." else planeacion
            canvas.drawText(wrappedPlan, 70f, 260f, paintBody)

            canvas.drawText("3. Ejecución Urbana:", 50f, 300f, paintTitle)
            val wrappedEj = if (ejecucion.length > 60) ejecucion.take(60) + "..." else ejecucion
            canvas.drawText(wrappedEj, 70f, 330f, paintBody)

            pdfDocument.finishPage(myPage)

            // Guardar en almacenamiento interno de la app
            val file = File(context.getExternalFilesDir(null), "Proyecto_Urbanismo_I_\${System.currentTimeMillis()}.pdf")
            pdfDocument.writeTo(FileOutputStream(file))
            pdfDocument.close()

            onSuccess(file)
        } catch (e: Exception) {
            onError(e)
        }
    }
}`
  }
];
