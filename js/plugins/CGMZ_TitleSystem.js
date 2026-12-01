/*:
 * @author Casper Gaming
 * @url https://www.caspergaming.com/plugins/cgmz/titlesystem/
 * @target MZ
 * @base CGMZ_Core
 * @orderAfter CGMZ_Core
 * @plugindesc Shows a queue of images/maps on the title screen
 * @help
 * ============================================================================
 * For terms and conditions using this plugin in your game please visit:
 * https://www.caspergaming.com/terms-of-use/
 * ============================================================================
 * Become a Patron to get access to beta/alpha plugins plus other goodies!
 * https://www.patreon.com/CasperGamingRPGM
 * ============================================================================
 * Version: 1.4.1
 * ----------------------------------------------------------------------------
 * Compatibility: Only tested with my CGMZ plugins.
 * Made for RPG Maker MZ 1.10.0
 * ----------------------------------------------------------------------------
 * Description: Allows you to show multiple images or maps in a cycle on the
 * title screen. It will cycle between each map/image in order, and can handle
 * screen effects and other event commands.
 * ----------------------------------------------------------------------------
 * Documentation:
 * Title images should be placed in img/titles1 and img/titles2. Maps are just
 * normal maps and support events/most event commands. You can set weather
 * effects, tints, move the camera, and more.
 * ------------------------Global Data Integration-----------------------------
 * This plugin can be used with CGMZ Global Data to only show certain maps or
 * images if the player has done something within a save file. For example,
 * you could show a specific image only if the player has beaten the game in
 * a save file.
 *
 * To set this up, use the Global Data Key and Global Data Info parameters.
 * The global data key is the key the global data was saved with, and the
 * global data info is what will be compared to the global data stored.
 *
 * If not using CGMZ Global Data, leave the global data params empty.
 * ---------------------------User Select Mode---------------------------------
 * Using Global Data, you can also optionally provide the player with the
 * ability to choose which title screen they want to see, including which
 * title screens are unlocked in a menu for them to browse.
 *
 * This mode allows the user to choose an option for their title screen, it
 * does not advance in sequence if this mode is selected. To access the User
 * Select scene, you can optionally use a Plugin Command during gameplay, or
 * you can add the scene to a command window using the following JS:
 * SceneManager.push(CGMZ_Scene_UserSelectTitle);
 *
 * Note that this option requires [CGMZ] Global Data since it has to save
 * the user's desired scene into global data so it can be loaded before the
 * title screen. If using this mode, you must set the Global Key. To make
 * options always available (at least one must be always available), leave the
 * Global Info blank.
 * ----------------------------Plugin Commands---------------------------------
 * This plugin supports the following Plugin Commands:
 *
 * • Call Scene
 * If allowing the user to select which title they see, this will call the
 * title select scene
 * ------------------------------Saved Games-----------------------------------
 * This plugin is fully compatible with saved games. This means you can:
 *
 * ✓ Add this plugin to a saved game and it will work as expected
 * ✓ Change any plugin params and changes will be reflected in saved games
 * ✓ Remove the plugin with no issue to save data
 * ----------------------------Required Plugin---------------------------------
 * Please note that all [CGMZ] plugins require [CGMZ] Core to be installed
 * above them in the plugin manager. You can download it from my website:
 * https://www.caspergaming.com/plugins/cgmz/core/
 * --------------------------------Filename------------------------------------
 * The filename for this plugin MUST remain CGMZ_TitleSystem.js
 * This is what it comes as when downloaded. The filename is used to load
 * parameters and execute plugin commands. If you change it, things will begin
 * behaving incorrectly and your game will probably crash. Please do not
 * rename the js file.
 * -----------------------------Latest Version---------------------------------
 * Hi all, this latest version fixes an issue that would cause an infinite loop
 * in fresh projects with no global data when using the new user select title
 * mode. It will now use the first title if there is no global data. It will
 * also default to the first title if you remove the title the player had
 * previously selected.
 *
 * I also added the option to change how many columns are in the user select
 * window, and the option to change how wide the window is.
 *
 * Version 1.4.1
 * - Added option to set column count and window width
 * - Fix bug when using user select mode on fresh project with no global data
 * - Fix bug with user select mode if you delete the user's selected title
 *
 * @command Call Scene
 * @desc Call the User Select scene (if enabled)
 *
 * @param Title Setup
 * 
 * @param Maps
 * @parent Title Setup
 * @type struct<Map>[]
 * @default []
 * @desc Set of maps/images to cycle through
 *
 * @param Mechanics
 *
 * @param Fade Speed
 * @parent Mechanics
 * @type number
 * @min 1
 * @max 255
 * @default 16
 * @desc Speed to fade out. Amount of opacity change per frame
 *
 * @param User Select Options
 *
 * @param Unknown User Select Image
 * @parent User Select Options
 * @type file
 * @dir img
 * @desc Image to show for an unknown user select option
 *
 * @param Unknown User Select Text
 * @parent User Select Options
 * @default ???
 * @desc Text to show for an unknown user select option
 *
 * @param User Select Title
 * @parent User Select Options
 * @default Select a Camp Site
 * @desc Text to show in the user select screen title window
 *
 * @param User Select Window Width
 * @parent User Select Options
 * @type number
 * @default 90
 * @desc The width of the user select window, as a percentage of screen width
 *
 * @param User Select Window Cols
 * @parent User Select Options
 * @type number
 * @default 3
 * @desc Number of columns in the user select window
 *
 * @param User Select Image Height
 * @parent User Select Options
 * @type number
 * @default 150
 * @desc Height to reserve for images in the user select scene
 *
 * @param Current Title Color
 * @parent User Select Options
 * @type color
 * @default 1
 * @desc Text color to draw the currently used title screen in
 *
 * @param Integrations
 *
 * @param [CGMZ] Global Data
 * @parent Integrations
 *
 * @param Allow User Select
 * @parent [CGMZ] Global Data
 * @type boolean
 * @default false
 * @desc If true, the user can access a scene to select a title screen
 *
 * @param [CGMZ] Scene Backgrounds
 * @parent Integrations
 *
 * @param User Select Scene Background
 * @parent [CGMZ] Scene Backgrounds
 * @desc A [CGMZ] Scene Backgrounds preset id to use for the user select scene
 *
 * @param [CGMZ] Controls Window
 * @parent Integrations
 *
 * @param User Select Controls Window
 * @parent [CGMZ] Controls Window
 * @desc A [CGMZ] Controls Window preset id to use for the user select scene
 *
 * @param [CGMZ] Window Backgrounds
 * @parent Integrations
 *
 * @param User Select Title Window Background
 * @parent [CGMZ] Window Backgrounds
 * @desc A [CGMZ] Window Backgrounds preset id to use for the user select scene - title window
 *
 * @param User Select Window Background
 * @parent [CGMZ] Window Backgrounds
 * @desc A [CGMZ] Window Backgrounds preset id to use for the user select scene - select window
 *
 * @param [CGMZ] Window Settings
 * @parent Integrations
 *
 * @param User Select Title Window Settings
 * @parent [CGMZ] Window Settings
 * @desc A [CGMZ] Window Settings preset id to use for the user select scene - title window
 *
 * @param User Select Window Settings
 * @parent [CGMZ] Window Settings
 * @desc A [CGMZ] Window Settings preset id to use for the user select scene - select window
*/
/*~struct~Map:
 * @param Image1
 * @type file
 * @dir img/titles1
 * @desc Image1 to display. If this option is used, the map option will not be used for this entry.
 *
 * @param Image2
 * @type file
 * @dir img/titles2
 * @desc Image2 to display. If this option is used, the map option will not be used for this entry.
 *
 * @param Video
 * @type file
 * @dir movies/
 * @desc Video file to display. If using this, do not set image or map parameters.
 * 
 * @param Map
 * @type map
 * @default 0
 * @desc Map to display. If this option is used, the image option will not be used for this entry.
 * 
 * @param DisplayTime
 * @type number
 * @min 1
 * @default 600
 * @desc Amount of frames to display the map/image.
 *
 * @param Integrations
 * 
 * @param Global Data Key
 * @parent Integrations
 * @desc Global Data Key that determines if this map/image is available
 * 
 * @param Global Data Info
 * @parent Integrations
 * @desc What to check the global data key for equivalency with (string)
 *
 * @param User Select Options
 * 
 * @param Select Image
 * @parent User Select Options
 * @type file
 * @dir img
 * @desc An image to show in the user select window for this option
 * 
 * @param Select Name
 * @parent User Select Options
 * @desc Text to show for this option in the user select window
*/
/*:es
 * @author Casper Gaming
 * @url https://www.caspergaming.com/plugins/cgmz/titlesystem/
 * @target MZ
 * @base CGMZ_Core
 * @orderAfter CGMZ_Core
 * @plugindesc Muestra una cola de imágenes/mapas en la pantalla de título.
 * @help
 * ============================================================================
 * Para términos y condiciones de uso de este pluging en tu juego, por favor
 * visita:
 * https://www.caspergaming.com/terms-of-use/
 * ============================================================================
 * ¡Conviértete en un Patrocinador para obtener acceso a los plugings beta y
 * alfa, ademas de otras cosas geniales!
 * https://www.patreon.com/CasperGamingRPGM
 * ============================================================================
 * Versión: 1.4.1
 * ----------------------------------------------------------------------------
 * Compatibilidad: Sólo probado con mis CGMZ plugins.
 * Hecho para RPG Maker MZ 1.10.0
 * ----------------------------------------------------------------------------
 * Descripción: Permite mostrar múltiples imágenes o mapas en un ciclo en la
 * pantalla de título. Alternará entre cada mapa/imagen en orden y puede manejar
 * efectos de pantalla y otros comandos de eventos.
 * ----------------------------------------------------------------------------
 * Documentación:
 * Las imágenes de título deben colocarse en img/titles1 e img/titles2. Los
 * mapas son solo mapas normales y soporta eventos/la mayoría de los comandos
 * de eventos. Puedes configurar los efectos del clima, tintes, mover la cámara
 * y más.
 * ---------------------Integración de datos globales--------------------------
 * Este plugin se puede usar con Datos Globales de CGMZ para mostrar solo
 * ciertos mapas o imágenes si el jugador ha hecho algo dentro de un archivo
 * guardado. Por ejemplo, podrías mostrar una imagen específica solo si el
 * jugador ha ganado el juego en un archivo guardado
 *
 * Para configurar esto, use los parámetros Clave e Información de los datos
 * globales. La clave de datos globales es la clave con la que se guardaron
 * estos datos y la información de datos globales es lo que se comparará con
 * estos datos almacenados.
 *
 * Si no usa los datos globales de CGMZ, deje los parámetros de datos globales
 * vacíos.
 * ---------------------------User Select Mode---------------------------------
 * Using Global Data, you can also optionally provide the player with the
 * ability to choose which title screen they want to see, including which
 * title screens are unlocked in a menu for them to browse.
 *
 * This mode allows the user to choose an option for their title screen, it
 * does not advance in sequence if this mode is selected. To access the User
 * Select scene, you can optionally use a Plugin Command during gameplay, or
 * you can add the scene to a command window using the following JS:
 * SceneManager.push(CGMZ_Scene_UserSelectTitle);
 *
 * Note that this option requires [CGMZ] Global Data since it has to save
 * the user's desired scene into global data so it can be loaded before the
 * title screen. If using this mode, you must set the Global Key. To make
 * options always available (at least one must be always available), leave the
 * Global Info blank.
 * ----------------------------Plugin Commands---------------------------------
 * This plugin supports the following Plugin Commands:
 *
 * • Call Scene
 * If allowing the user to select which title they see, this will call the
 * title select scene
 * ------------------------------Saved Games-----------------------------------
 * This plugin is fully compatible with saved games. This means you can:
 *
 * ✓ Add this plugin to a saved game and it will work as expected
 * ✓ Change any plugin params and changes will be reflected in saved games
 * ✓ Remove the plugin with no issue to save data
 * ----------------------------Required Plugin---------------------------------
 * Please note that all [CGMZ] plugins require [CGMZ] Core to be installed
 * above them in the plugin manager. You can download it from my website:
 * https://www.caspergaming.com/plugins/cgmz/core/
 * --------------------------------Filename------------------------------------
 * The filename for this plugin MUST remain CGMZ_TitleSystem.js
 * This is what it comes as when downloaded. The filename is used to load
 * parameters and execute plugin commands. If you change it, things will begin
 * behaving incorrectly and your game will probably crash. Please do not
 * rename the js file.
 * -----------------------------Latest Version---------------------------------
 * Hi all, this latest version fixes an issue that would cause an infinite loop
 * in fresh projects with no global data when using the new user select title
 * mode. It will now use the first title if there is no global data. It will
 * also default to the first title if you remove the title the player had
 * previously selected.
 *
 * I also added the option to change how many columns are in the user select
 * window, and the option to change how wide the window is.
 *
 * Version 1.4.1
 * - Added option to set column count and window width
 * - Fix bug when using user select mode on fresh project with no global data
 * - Fix bug with user select mode if you delete the user's selected title
 *
 * @command Call Scene
 * @desc Call the User Select scene (if enabled)
 *
 * @param Title Setup
 * 
 * @param Maps
 * @parent Title Setup
 * @text Mapas
 * @type struct<Map>[]
 * @default []
 * @desc Conjunto de mapas/imágenes para recorrer.
 *
 * @param Mechanics
 *
 * @param Fade Speed
 * @parent Mechanics
 * @text Velocidad de desvanecimiento
 * @type number
 * @min 1
 * @max 255
 * @default 16
 * @desc Velocidad de desvanecimiento. Cantidad de cambio de opacidad por fotograma. Predeterminado 16.
 *
 * @param User Select Options
 *
 * @param Unknown User Select Image
 * @parent User Select Options
 * @type file
 * @dir img
 * @desc Image to show for an unknown user select option
 *
 * @param Unknown User Select Text
 * @parent User Select Options
 * @default ???
 * @desc Text to show for an unknown user select option
 *
 * @param User Select Title
 * @parent User Select Options
 * @default Select a Camp Site
 * @desc Text to show in the user select screen title window
 *
 * @param User Select Window Width
 * @parent User Select Options
 * @type number
 * @default 90
 * @desc The width of the user select window, as a percentage of screen width
 *
 * @param User Select Window Cols
 * @parent User Select Options
 * @type number
 * @default 3
 * @desc Number of columns in the user select window
 *
 * @param User Select Image Height
 * @parent User Select Options
 * @type number
 * @default 150
 * @desc Height to reserve for images in the user select scene
 *
 * @param Current Title Color
 * @parent User Select Options
 * @type color
 * @default 1
 * @desc Text color to draw the currently used title screen in
 *
 * @param Integrations
 *
 * @param [CGMZ] Global Data
 * @parent Integrations
 *
 * @param Allow User Select
 * @parent [CGMZ] Global Data
 * @type boolean
 * @default false
 * @desc If true, the user can access a scene to select a title screen
 *
 * @param [CGMZ] Scene Backgrounds
 * @parent Integrations
 *
 * @param User Select Scene Background
 * @parent [CGMZ] Scene Backgrounds
 * @desc A [CGMZ] Scene Backgrounds preset id to use for the user select scene
 *
 * @param [CGMZ] Controls Window
 * @parent Integrations
 *
 * @param User Select Controls Window
 * @parent [CGMZ] Controls Window
 * @desc A [CGMZ] Controls Window preset id to use for the user select scene
 *
 * @param [CGMZ] Window Backgrounds
 * @parent Integrations
 *
 * @param User Select Title Window Background
 * @parent [CGMZ] Window Backgrounds
 * @desc A [CGMZ] Window Backgrounds preset id to use for the user select scene - select window
 *
 * @param User Select Window Background
 * @parent [CGMZ] Window Backgrounds
 * @desc A [CGMZ] Window Backgrounds preset id to use for the user select scene - title window
 *
 * @param [CGMZ] Window Settings
 * @parent Integrations
 *
 * @param User Select Title Window Settings
 * @parent [CGMZ] Window Settings
 * @desc A [CGMZ] Window Settings preset id to use for the user select scene - select window
 *
 * @param User Select Window Settings
 * @parent [CGMZ] Window Settings
 * @desc A [CGMZ] Window Settings preset id to use for the user select scene - title window
*/
/*~struct~Map:es
 * @param Image1
 * @text Imagen 1
 * @type file
 * @dir img/titles1
 * @desc Imagen1 para mostrar. Si se usa esta opción, la opción de mapa no se usará para esta entrada
 *
 * @param Image2
 * @text Imagen 2
 * @type file
 * @dir img/titles2
 * @desc Imagen2 para mostrar. Si se usa esta opción, la opción de mapa no se usará para esta entrada.
 *
 * @param Video
 * @type file
 * @dir movies/
 * @desc Video file to display. If using this, do not set image or map parameters.
 * 
 * @param Map
 * @text Mapa
 * @type map
 * @default 0
 * @desc Mapa para mostrar. Si se usa esta opción, la opción de imagen no se usará para esta entrada.
 * 
 * @param DisplayTime
 * @text Tiempo de Visualización
 * @type number
 * @min 1
 * @default 600
 * @desc Cantidad de fotogramas para mostrar el mapa/imagen.
 * 
 * @param Global Data Key
 * @text Clave de datos globales
 * @desc Clave de datos globales que determina si este mapa/imagen se muestra en el ciclo.
 * 
 * @param Global Data Info
 * @text Inormación de datos globales
 * @desc Qué verificar en la clave de datos globales para la equivalencia con (cadena).
*/
Imported.CGMZ_TitleSystem = true;
CGMZ.Versions["Title System"] = "1.4.1";
CGMZ.TitleSystem = {};
CGMZ.TitleSystem.parameters = PluginManager.parameters('CGMZ_TitleSystem');
CGMZ.TitleSystem.UnknownUserSelectImage = CGMZ.TitleSystem.parameters["Unknown User Select Image"];
CGMZ.TitleSystem.UnknownUserSelectText = CGMZ.TitleSystem.parameters["Unknown User Select Text"];
CGMZ.TitleSystem.UserSelectTitle = CGMZ.TitleSystem.parameters["User Select Title"];
CGMZ.TitleSystem.UserSelectSceneBackground = CGMZ.TitleSystem.parameters["User Select Scene Background"];
CGMZ.TitleSystem.UserSelectControlsWindow = CGMZ.TitleSystem.parameters["User Select Controls Window"];
CGMZ.TitleSystem.UserSelectTitleWindowBackground = CGMZ.TitleSystem.parameters["User Select Title Window Background"];
CGMZ.TitleSystem.UserSelectWindowBackground = CGMZ.TitleSystem.parameters["User Select Window Background"];
CGMZ.TitleSystem.UserSelectTitleWindowSettings = CGMZ.TitleSystem.parameters["User Select Title Window Settings"];
CGMZ.TitleSystem.UserSelectWindowSettings = CGMZ.TitleSystem.parameters["User Select Window Settings"];
CGMZ.TitleSystem.AllowUserSelect = (CGMZ.TitleSystem.parameters["Allow User Select"] === 'true');
CGMZ.TitleSystem.FadeSpeed = Number(CGMZ.TitleSystem.parameters["Fade Speed"]);
CGMZ.TitleSystem.UserSelectImageHeight = Number(CGMZ.TitleSystem.parameters["User Select Image Height"]);
CGMZ.TitleSystem.UserSelectWindowWidth = Number(CGMZ.TitleSystem.parameters["User Select Window Width"]);
CGMZ.TitleSystem.UserSelectWindowCols = Number(CGMZ.TitleSystem.parameters["User Select Window Cols"]);
CGMZ.TitleSystem.Cycle = CGMZ_Utils.parseJSON(CGMZ.TitleSystem.parameters["Maps"], [], "[CGMZ] Title System", "Your Maps parameter was set up incorrectly and could not be read.").map(json => {
	const parsed = CGMZ_Utils.parseJSON(json, null, "[CGMZ] Title System", "One of your title displays was set up incorrectly and could not be read");
	if(!parsed) return null;
	return {
		img1: parsed["Image1"],
		img2: parsed["Image2"],
		video: parsed.Video,
		map: Number(parsed.Map),
		displayTime: Number(parsed["DisplayTime"]),
		globalDataKey: parsed["Global Data Key"],
		globalDataInfo: parsed["Global Data Info"],
		selectImage: parsed["Select Image"],
		selectName: parsed["Select Name"]
	}
}).filter(x => !!x);
//=============================================================================
// CGMZ_Temp
//-----------------------------------------------------------------------------
// Handle plugin commands
//=============================================================================
//-----------------------------------------------------------------------------
// Register Plugin Commands
//-----------------------------------------------------------------------------
const alias_CGMZTitleSystem_registerPluginCommands = CGMZ_Temp.prototype.registerPluginCommands;
CGMZ_Temp.prototype.registerPluginCommands = function() {
	alias_CGMZTitleSystem_registerPluginCommands.call(this);
	PluginManager.registerCommand("CGMZ_TitleSystem", "Call Scene", this.pluginCommandTitleSystemCallScene);
};
//-----------------------------------------------------------------------------
// Plugin Command - Enter Vehicle
//-----------------------------------------------------------------------------
CGMZ_Temp.prototype.pluginCommandTitleSystemCallScene = function() {
	SceneManager.push(CGMZ_Scene_UserSelectTitle);
};
//=============================================================================
// Scene_Title
//-----------------------------------------------------------------------------
// Modify the title scene to cycle between different maps in the background
//=============================================================================
//-----------------------------------------------------------------------------
// Also initialize map variables
//-----------------------------------------------------------------------------
const alias_CGMZ_TitleSystem_initialize = Scene_Title.prototype.initialize;
Scene_Title.prototype.initialize = function() {
	alias_CGMZ_TitleSystem_initialize.call(this);
	this._CGMZ_titleSystem_mapLoaded = false;
	this._CGMZ_ts_cycle = ($cgmzTemp) ? $cgmzTemp._titleCycle : 0;
	this._CGMZ_ts_maxCycle = CGMZ.TitleSystem.Cycle.length;
	this._CGMZ_ts_maxEligibleCycle = this.CGMZ_calculateMaxTitleSystemCycles();
	this._CGMZ_titleSystem_newGameSelected = false;
	$gamePlayer._followers = new Game_Followers();
	$gamePlayer.setImage("", 0);
};
//-----------------------------------------------------------------------------
// Get the current title map
//-----------------------------------------------------------------------------
Scene_Title.prototype.CGMZ_titleMap = function() {
	return CGMZ.TitleSystem.Cycle[this._CGMZ_ts_cycle];
};
//-----------------------------------------------------------------------------
// Calculate how many eligible title screens can be cycled through
//-----------------------------------------------------------------------------
Scene_Title.prototype.CGMZ_calculateMaxTitleSystemCycles = function() {
	let total = 0;
	for(const cycle of CGMZ.TitleSystem.Cycle) {
		if(Imported.CGMZ_GlobalData && $cgmzGlobal && cycle.globalDataKey) {
			const key = cycle.globalDataKey;
			const info = cycle.globalDataInfo;
			if($cgmzGlobal.getData(key) !== info) {
				continue;
			}
		}
		total++;
	}
	return total;
};
//-----------------------------------------------------------------------------
// If not set up, use default title. Else use new title system.
//-----------------------------------------------------------------------------
const alias_CGMZ_TitleSystem_createBackground = Scene_Title.prototype.createBackground;
Scene_Title.prototype.createBackground = function() {
	alias_CGMZ_TitleSystem_createBackground.call(this);
	this._CGMZ_titleSystem_backSpriteSet = new Sprite();
	this._CGMZ_titleSystem_fadeSprite = new ScreenSprite();
	this._CGMZ_titleSystem_videoSprite = new Sprite();
	this._CGMZ_titleSystem_videoSprite.bitmap = new Bitmap(Graphics.width, Graphics.height);
	this.addChild(this._CGMZ_titleSystem_videoSprite);
	this.addChild(this._CGMZ_titleSystem_backSpriteSet);
	this.addChild(this._CGMZ_titleSystem_fadeSprite);
	this._CGMZ_titleSystem_fadeSprite.setBlack();
	this.CGMZ_titleSystem_setupCycle();
};
//-----------------------------------------------------------------------------
// Advance to the next map/image in the cycle
//-----------------------------------------------------------------------------
Scene_Title.prototype.CGMZ_titleSystem_advanceCycle = function() {
	this._CGMZ_ts_cycle++;
	if(this._CGMZ_ts_cycle >= this._CGMZ_ts_maxCycle) {
		this._CGMZ_ts_cycle = 0;
	}
	this.CGMZ_titleSystem_setupCycle();
};
//-----------------------------------------------------------------------------
// Setup new map/image in the cycle.
//-----------------------------------------------------------------------------
Scene_Title.prototype.CGMZ_titleSystem_setupCycle = function() {
	if(Imported.CGMZ_GlobalData && $cgmzGlobal && CGMZ.TitleSystem.AllowUserSelect) {
		const selectedKey = $cgmzGlobal.getData('cgmz-titleSystem-internalUseOnly-userSelectTitle');
		const key = this.CGMZ_titleMap().globalDataKey;
		if(selectedKey && selectedKey !== key) {
			if(this._CGMZ_ts_cycle >= this._CGMZ_ts_maxCycle - 1) {
				this._CGMZ_ts_cycle = 0;
			} else {
				this.CGMZ_titleSystem_advanceCycle();
				return;
			}
		}
	} else if(Imported.CGMZ_GlobalData && $cgmzGlobal && this.CGMZ_titleMap().globalDataKey && this._CGMZ_ts_maxEligibleCycle > 0) {
		const key = this.CGMZ_titleMap().globalDataKey;
		const info = this.CGMZ_titleMap().globalDataInfo;
		if($cgmzGlobal.getData(key) !== info) {
			this.CGMZ_titleSystem_advanceCycle();
			return;
		}
	}
	CGMZ_Video.pause();
	this._CGMZ_titleSystem_videoSprite.hide();
	this.CGMZ_titleSystem_clearMap();
	this.playTitleMusic();
	this._CGMZ_titleSystem_mapLoaded = false;
	if(this.CGMZ_titleMap().img1) {
		this.CGMZ_titleSystem_handleImage();
	} else if(this.CGMZ_titleMap().map) {
		this.CGMZ_titleSystem_handleMap();
	} else {
		this.CGMZ_titleSystem_handleVideo();
	}
	this._CGMZ_titleSystem_timer = 0;
	this._needsFadeIn = true;
	this._needsFadeOut = false;
};
//-----------------------------------------------------------------------------
// Handling for images
//-----------------------------------------------------------------------------
Scene_Title.prototype.CGMZ_titleSystem_handleImage = function() {
	this._backSprite1.bitmap = ImageManager.loadTitle1(this.CGMZ_titleMap().img1);
	this._backSprite2.bitmap = ImageManager.loadTitle2(this.CGMZ_titleMap().img2);
	this.adjustBackground();
};
//-----------------------------------------------------------------------------
// Handle the map loading
//-----------------------------------------------------------------------------
Scene_Title.prototype.CGMZ_titleSystem_handleMap = function() {
	if($cgmzTemp && $cgmzTemp._titleSystemMapDataLoaded === this.CGMZ_titleMap().map) {
		return;
	}
	$cgmzTemp._titleSystemMapDataLoaded = this.CGMZ_titleMap().map;
	DataManager.loadMapData(this.CGMZ_titleMap().map);
};
//-----------------------------------------------------------------------------
// Handle the video loading
//-----------------------------------------------------------------------------
Scene_Title.prototype.CGMZ_titleSystem_handleVideo = function() {
	CGMZ_Video.play(this.CGMZ_titleMap().video);
	CGMZ_Video.setVolume(0);
	this._CGMZ_titleSystem_videoSprite.show();
};
//-----------------------------------------------------------------------------
// Remove the map spriteset
//-----------------------------------------------------------------------------
Scene_Title.prototype.CGMZ_titleSystem_clearMap = function() {
	if(this.CGMZ_titleMap().map && $cgmzTemp && $cgmzTemp._titleSystemMapDataLoaded === this.CGMZ_titleMap().map) {
		return;
	}
	$gameScreen.clearWeather();
	$gameScreen.clearPictures();
	$gameScreen.clearShake();
	$gameScreen.clearFlash();
	$gameScreen.clearZoom();
	$gameScreen.clearTone();
	$gameScreen.clearFade();
	this._CGMZ_titleSystem_backSpriteSet.removeChild(this._CGMZ_titleSystem_spriteset);
};
//-----------------------------------------------------------------------------
// Alias. Update the title scene with fade in/out for maps/images.
//-----------------------------------------------------------------------------
const alias_CGMZ_TitleSystem_update = Scene_Title.prototype.update;
Scene_Title.prototype.update = function() {
	alias_CGMZ_TitleSystem_update.call(this);
	if(SceneManager.isSceneChanging()) return;
	if($cgmzTemp) $cgmzTemp.resetIdleTimer();
	if(!this.CGMZ_titleMap().img1 && !this.CGMZ_titleMap().video && this._CGMZ_titleSystem_mapLoaded) {
		$gameMap.update(true);
		$gamePlayer.update(false);
		$gameTimer.update(false);
		$gameScreen.update();
	}
	if(this.CGMZ_titleMap().video) {
		const video = CGMZ_Video._element;
		this._CGMZ_titleSystem_videoSprite.bitmap.clear();
		this._CGMZ_titleSystem_videoSprite.bitmap.context.drawImage(video, 0, 0, Graphics.width, Graphics.height);
		this._CGMZ_titleSystem_videoSprite.bitmap._baseTexture.update();
	}
	if(this._needsFadeIn && this.isReady()) {
		this.adjustBackground();
		this.CGMZ_titleSystem_updateFadeIn();
	} else if(this._needsFadeOut) {
		this.CGMZ_titleSystem_updateFadeOut();
	} else if(!this._needsFadeIn && !this._needsFadeOut) {
		this._CGMZ_titleSystem_timer += 1 * !CGMZ.TitleSystem.AllowUserSelect;
		if(this._CGMZ_titleSystem_timer >= this.CGMZ_titleMap().displayTime) {
			if(this._CGMZ_ts_maxEligibleCycle > 1 || this._CGMZ_titleSystem_newGameSelected) this._needsFadeOut = true;
		}
	}
};
//-----------------------------------------------------------------------------
// Update Fade In
//-----------------------------------------------------------------------------
Scene_Title.prototype.CGMZ_titleSystem_updateFadeIn = function() {
	this._CGMZ_titleSystem_fadeSprite.opacity -= CGMZ.TitleSystem.FadeSpeed;
	if(this._CGMZ_titleSystem_fadeSprite.opacity <= 0) {
		this._needsFadeIn = false;
	}
};
//-----------------------------------------------------------------------------
// Update Fade Out. Advance the cycle when done fading out
//-----------------------------------------------------------------------------
Scene_Title.prototype.CGMZ_titleSystem_updateFadeOut = function() {
	this._CGMZ_titleSystem_fadeSprite.opacity += CGMZ.TitleSystem.FadeSpeed;
	if(this._CGMZ_titleSystem_fadeSprite.opacity >= 255) {
		this._needsFadeOut = false;
		if(this._CGMZ_titleSystem_newGameSelected) {
			alias_CGMZTitleSystem_SceneTitle_commandNewGame.call(this);
		} else {
			this.CGMZ_titleSystem_advanceCycle();
		}
	}
};
//-----------------------------------------------------------------------------
// Check if scene is ready to display new item in cycle
//-----------------------------------------------------------------------------
const alias_CGMZ_TitleSystem_isReady = Scene_Title.prototype.isReady;
Scene_Title.prototype.isReady = function() {
	if(!this.CGMZ_titleMap().img1 && !this.CGMZ_titleMap().video) {
		if (!this._CGMZ_titleSystem_mapLoaded && DataManager.isMapLoaded()) {
			this.CGMZ_titleSystem_onMapLoaded();
			this._CGMZ_titleSystem_mapLoaded = true;
		}
		return this._CGMZ_titleSystem_mapLoaded && alias_CGMZ_TitleSystem_isReady.call(this);
	}
	return alias_CGMZ_TitleSystem_isReady.call(this);
};
//-----------------------------------------------------------------------------
// After loading map, setup $gameMap and spriteset
//-----------------------------------------------------------------------------
Scene_Title.prototype.CGMZ_titleSystem_onMapLoaded = function() {
	$gameMap.setup(this.CGMZ_titleMap().map);
	this._CGMZ_titleSystem_spriteset = new Spriteset_Map();
	this._CGMZ_titleSystem_backSpriteSet.addChild(this._CGMZ_titleSystem_spriteset);
};
//-----------------------------------------------------------------------------
// Save cycle position when scene is stopped
//-----------------------------------------------------------------------------
const alias_CGMZ_TitleSystem_stop = Scene_Title.prototype.stop;
Scene_Title.prototype.stop = function() {
	$cgmzTemp._titleCycle = this._CGMZ_ts_cycle;
	alias_CGMZ_TitleSystem_stop.call(this);
};
//-----------------------------------------------------------------------------
// Pause updating when new game is chosen
//-----------------------------------------------------------------------------
const alias_CGMZTitleSystem_SceneTitle_commandNewGame = Scene_Title.prototype.commandNewGame;
Scene_Title.prototype.commandNewGame = function() {
    this._CGMZ_titleSystem_timer = this.CGMZ_titleMap().displayTime;
	this._CGMZ_titleSystem_newGameSelected = true;
};
//=============================================================================
// CGMZ_Temp
//-----------------------------------------------------------------------------
// Save position of title screen cycle (not included in save data)
//=============================================================================
//-----------------------------------------------------------------------------
// Save title system cycle position
//-----------------------------------------------------------------------------
const alias_CGMZTitleSystem_createPluginData = CGMZ_Temp.prototype.createPluginData;
CGMZ_Temp.prototype.createPluginData = function() {
	alias_CGMZTitleSystem_createPluginData.call(this);
	this._titleCycle = 0;
};
//=============================================================================
// Scene_GameEnd
//-----------------------------------------------------------------------------
// Reset the cycle position if going back to title
//=============================================================================
//-----------------------------------------------------------------------------
// Reset the title position
//-----------------------------------------------------------------------------
const alias_CGMZTitleSystem_SceneGameEnd_commandToTitle = Scene_GameEnd.prototype.commandToTitle;
Scene_GameEnd.prototype.commandToTitle = function() {
	if($cgmzTemp) $cgmzTemp._titleCycle = 0;
    alias_CGMZTitleSystem_SceneGameEnd_commandToTitle.call(this);
};
//=============================================================================
// CGMZ_Scene_UserSelectTitle
//-----------------------------------------------------------------------------
// Handle the user select title scene
//=============================================================================
function CGMZ_Scene_UserSelectTitle() {
	this.initialize.apply(this, arguments);
}
CGMZ_Scene_UserSelectTitle.prototype = Object.create(Scene_MenuBase.prototype);
CGMZ_Scene_UserSelectTitle.prototype.constructor = CGMZ_Scene_UserSelectTitle;
//-----------------------------------------------------------------------------
// Create scene windows
//-----------------------------------------------------------------------------
CGMZ_Scene_UserSelectTitle.prototype.create = function() {
	Scene_MenuBase.prototype.create.call(this);
	this.createTitleWindow();
	this.createSelectWindow();
};
//-----------------------------------------------------------------------------
// Create title window
//-----------------------------------------------------------------------------
CGMZ_Scene_UserSelectTitle.prototype.createTitleWindow = function() {
	const rect = this.titleWindowRect();
	this._titleWindow = new CGMZ_Window_UserSelectTitle(rect);
	this.addWindow(this._titleWindow);
};
//-----------------------------------------------------------------------------
// Get title window rect
//-----------------------------------------------------------------------------
CGMZ_Scene_UserSelectTitle.prototype.titleWindowRect = function() {
	const width = Graphics.boxWidth * (CGMZ.TitleSystem.UserSelectWindowWidth / 100.0);
	const height = this.calcWindowHeight(1, false);
	const x = (Graphics.boxWidth - width) / 2;
	const y = this.buttonAreaHeight();
	return new Rectangle(x, y, width, height);
};
//-----------------------------------------------------------------------------
// Create select window
//-----------------------------------------------------------------------------
CGMZ_Scene_UserSelectTitle.prototype.createSelectWindow = function() {
	const rect = this.selectWindowRect();
	this._selectWindow = new CGMZ_Window_UserSelectTitleSelect(rect);
	this._selectWindow.setHandler('ok', this.onSelect.bind(this));
	this._selectWindow.setHandler('cancel', this.popScene.bind(this));
	this.addWindow(this._selectWindow);
};
//-----------------------------------------------------------------------------
// Get select window rect
//-----------------------------------------------------------------------------
CGMZ_Scene_UserSelectTitle.prototype.selectWindowRect = function() {
	const width = this._titleWindow.width;
	const height = Graphics.boxHeight * (70 / 100.0);
	const x = this._titleWindow.x;
	const y = this._titleWindow.y + this._titleWindow.height;
	return new Rectangle(x, y, width, height);
};
//-----------------------------------------------------------------------------
// On title select
//-----------------------------------------------------------------------------
CGMZ_Scene_UserSelectTitle.prototype.onSelect = function() {
	$cgmzGlobal.addData('cgmz-titleSystem-internalUseOnly-userSelectTitle', this._selectWindow.item().globalDataKey);
	DataManager.CGMZ_saveGlobalCGMZInfo();
	$cgmzTemp._titleCycle = 0;
	this.popScene();
};
//-----------------------------------------------------------------------------
// Get the scene's custom scene background for [CGMZ] Scene Backgrounds
// No need to check if Scene Backgrounds is installed because this custom func is only called by that plugin
//-----------------------------------------------------------------------------
CGMZ_Scene_UserSelectTitle.prototype.CGMZ_getCustomSceneBackground = function() {
	return $cgmzTemp.sceneBackgroundPresets[CGMZ.TitleSystem.UserSelectSceneBackground];
};
//-----------------------------------------------------------------------------
// Get controls window preset for [CGMZ] Controls Window
// No need to check if plugin is installed because this custom func is only called by that plugin
//-----------------------------------------------------------------------------
CGMZ_Scene_UserSelectTitle.prototype.CGMZ_getControlsWindowOtherPreset = function() {
	return $cgmzTemp.getControlWindowPresetOther(CGMZ.TitleSystem.UserSelectControlsWindow);
};
//=============================================================================
// CGMZ_Window_UserSelectTitle
//-----------------------------------------------------------------------------
// Window displaying the title of the scene
//=============================================================================
function CGMZ_Window_UserSelectTitle() {
	this.initialize.apply(this, arguments);
}
CGMZ_Window_UserSelectTitle.prototype = Object.create(Window_Base.prototype);
CGMZ_Window_UserSelectTitle.prototype.constructor = CGMZ_Window_UserSelectTitle;
//-----------------------------------------------------------------------------
// Initialize
//-----------------------------------------------------------------------------
CGMZ_Window_UserSelectTitle.prototype.initialize = function(rect) {
	Window_Base.prototype.initialize.call(this, rect);
	if(Imported.CGMZ_WindowSettings && CGMZ.TitleSystem.UserSelectTitleWindowSettings) this.CGMZ_setWindowSettings(CGMZ.TitleSystem.UserSelectTitleWindowSettings);
	if(Imported.CGMZ_WindowBackgrounds && CGMZ.TitleSystem.UserSelectTitleWindowBackground) this.CGMZ_setWindowBackground(CGMZ.TitleSystem.UserSelectTitleWindowBackground);
	this.refresh();
};
//-----------------------------------------------------------------------------
// Refresh
//-----------------------------------------------------------------------------
CGMZ_Window_UserSelectTitle.prototype.refresh = function() {
	this.contents.clear();
	this.CGMZ_drawTextLine(CGMZ.TitleSystem.UserSelectTitle, 0, 0, this.contents.width, 'center');
};
//=============================================================================
// CGMZ_Window_UserSelectTitleSelect
//-----------------------------------------------------------------------------
// Selectable window for choosing which title the user wants to see
//=============================================================================
function CGMZ_Window_UserSelectTitleSelect(rect) {
	this.initialize.apply(this, arguments);
}
CGMZ_Window_UserSelectTitleSelect.prototype = Object.create(Window_Selectable.prototype);
CGMZ_Window_UserSelectTitleSelect.prototype.constructor = CGMZ_Window_UserSelectTitleSelect;
//-----------------------------------------------------------------------------
// Initialize
//-----------------------------------------------------------------------------
CGMZ_Window_UserSelectTitleSelect.prototype.initialize = function(rect) {
	Window_Selectable.prototype.initialize.call(this, rect);
	if(Imported.CGMZ_WindowSettings && CGMZ.TitleSystem.UserSelectWindowSettings) this.CGMZ_setWindowSettings(CGMZ.TitleSystem.UserSelectWindowSettings);
	if(Imported.CGMZ_WindowBackgrounds && CGMZ.TitleSystem.UserSelectWindowBackground) this.CGMZ_setWindowBackground(CGMZ.TitleSystem.UserSelectWindowBackground);
	this.refresh();
	this.selectCurrentTitle();
	this.activate();
};
//-----------------------------------------------------------------------------
// Current item
//-----------------------------------------------------------------------------
CGMZ_Window_UserSelectTitleSelect.prototype.item = function() {
	return this._data[this.index()];
};
//-----------------------------------------------------------------------------
// Max items
//-----------------------------------------------------------------------------
CGMZ_Window_UserSelectTitleSelect.prototype.maxItems = function() {
	return this._data ? this._data.length : 1;
};
//-----------------------------------------------------------------------------
// Max columns
//-----------------------------------------------------------------------------
CGMZ_Window_UserSelectTitleSelect.prototype.maxCols = function() {
	return CGMZ.TitleSystem.UserSelectWindowCols;
};
//-----------------------------------------------------------------------------
// Column Spacing
//-----------------------------------------------------------------------------
CGMZ_Window_UserSelectTitleSelect.prototype.colSpacing = function() {
	return 8;
};
//-----------------------------------------------------------------------------
// Row Spacing
//-----------------------------------------------------------------------------
CGMZ_Window_UserSelectTitleSelect.prototype.rowSpacing = function() {
	return 4;
};
//-----------------------------------------------------------------------------
// Get item height
//-----------------------------------------------------------------------------
CGMZ_Window_UserSelectTitleSelect.prototype.itemHeight = function() {
    return Window_Selectable.prototype.itemHeight.call(this) + CGMZ.TitleSystem.UserSelectImageHeight;
};
//-----------------------------------------------------------------------------
// Refresh
//-----------------------------------------------------------------------------
CGMZ_Window_UserSelectTitleSelect.prototype.refresh = function() {
	this.makeItemList();
	Window_Selectable.prototype.refresh.call(this);
};
//-----------------------------------------------------------------------------
// Make item list
//-----------------------------------------------------------------------------
CGMZ_Window_UserSelectTitleSelect.prototype.makeItemList = function() {
	this._data = CGMZ.TitleSystem.Cycle;
};
//-----------------------------------------------------------------------------
// Check if current item is enabled
//-----------------------------------------------------------------------------
CGMZ_Window_UserSelectTitleSelect.prototype.isCurrentItemEnabled = function() {
	return this.isItemEnabled(this.index());
};
//-----------------------------------------------------------------------------
// Check if an item is enabled, if no info always true, else compare value with info
//-----------------------------------------------------------------------------
CGMZ_Window_UserSelectTitleSelect.prototype.isItemEnabled = function(index) {
	const info = this._data[index]?.globalDataInfo;
	if(!info) return true;
	const value = $cgmzGlobal?.getData(this._data[index]?.globalDataKey);
	return (value === info)
};
//-----------------------------------------------------------------------------
// Draw item in list
//-----------------------------------------------------------------------------
CGMZ_Window_UserSelectTitleSelect.prototype.drawItem = function(index) {
	const item = this._data[index];
	const info = item.globalDataInfo;
	const key = item.globalDataKey;
	const value = $cgmzGlobal?.getData(item.globalDataKey);
	if(!info || info === value) {
		this.addKnownItem(index);
	} else {
		this.addUnknownItem(index);
	}
};
//-----------------------------------------------------------------------------
// Add an unknown item
//-----------------------------------------------------------------------------
CGMZ_Window_UserSelectTitleSelect.prototype.addKnownItem = function(index) {
	this.changePaintOpacity(this.isItemEnabled(index));
	const item = this._data[index];
	const rect = this.itemRectWithPadding(index);
	this.CGMZ_drawTextLine(item.selectName, rect.x, rect.y + CGMZ.TitleSystem.UserSelectImageHeight, rect.width, 'center');
	const sprite = new Sprite();
	const imgData = CGMZ_Utils.getImageData(item.selectImage, "img");
	sprite.bitmap = ImageManager.loadBitmap(imgData.folder, imgData.filename);
	sprite.bitmap.addLoadListener(this.addSpriteAfterLoad.bind(this, sprite, rect));
};
//-----------------------------------------------------------------------------
// Add an unknown item
//-----------------------------------------------------------------------------
CGMZ_Window_UserSelectTitleSelect.prototype.addUnknownItem = function(index) {
	this.changePaintOpacity(this.isItemEnabled(index));
	const item = this._data[index];
	const rect = this.itemRectWithPadding(index);
	this.CGMZ_drawTextLine(CGMZ.TitleSystem.UnknownUserSelectText, rect.x, rect.y + CGMZ.TitleSystem.UserSelectImageHeight, rect.width, 'center');
	const sprite = new Sprite();
	const imgData = CGMZ_Utils.getImageData(CGMZ.TitleSystem.UnknownUserSelectImage, "img");
	sprite.bitmap = ImageManager.loadBitmap(imgData.folder, imgData.filename);
	sprite.bitmap.addLoadListener(this.addSpriteAfterLoad.bind(this, sprite, rect));
};
//-----------------------------------------------------------------------------
// Add a sprite after its bitmap is loaded
//-----------------------------------------------------------------------------
CGMZ_Window_UserSelectTitleSelect.prototype.addSpriteAfterLoad = function(sprite, rect) {
	sprite.x = rect.x + rect.width / 2;
	sprite.anchor.x = 0.5;
	sprite.y = rect.y + 4;
	if(sprite.width > rect.width) {
		const scaleX = rect.width / sprite.width;
		sprite.scale.x = scaleX;
	}
	if(sprite.height > CGMZ.TitleSystem.UserSelectImageHeight) {
		const scaleY = CGMZ.TitleSystem.UserSelectImageHeight / sprite.height;
		sprite.scale.y = scaleY;
	}
	sprite.show();
	this.addInnerChild(sprite);
};
//-----------------------------------------------------------------------------
// Select the currently used title
//-----------------------------------------------------------------------------
CGMZ_Window_UserSelectTitleSelect.prototype.selectCurrentTitle = function() {
	const selectedKey = $cgmzGlobal?.getData('cgmz-titleSystem-internalUseOnly-userSelectTitle');
	if(!selectedKey) {
		this.select(0);
	} else {
		for(let i = 0; i < this._data.length; i++) {
			if(this._data[i].globalDataKey === selectedKey) {
				this.select(i);
				break;
			}
		}
	}
};
//=============================================================================
// Sprite_Character
//-----------------------------------------------------------------------------
// Fix issue with game map tileset being null on title screen
//=============================================================================
//-----------------------------------------------------------------------------
// First check if tileset is available
//-----------------------------------------------------------------------------
const alias_CGMZTitleSystem_SpriteCharacter_tilesetBitmap = Sprite_Character.prototype.tilesetBitmap;
Sprite_Character.prototype.tilesetBitmap = function(tileId) {
	if(!$gameMap.tileset()) return ImageManager._emptyBitmap;
	return alias_CGMZTitleSystem_SpriteCharacter_tilesetBitmap.apply(this, arguments);
};