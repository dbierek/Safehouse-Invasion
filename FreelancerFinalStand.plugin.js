// Peacock plugin for Freelancer: Final Stand.
// SMF already hands Peacock the contract, unlockables and images. This adds what
// Peacock keeps itself: the location, its entrance and the campaign menu entry.
const { log, LogLevel } = require("@peacockproject/core/loggingInterop")
const { getUserData } = require("@peacockproject/core/databaseHandler")

const CONTRACT_ID = "984aeb2a-bfdb-4428-9e71-10644e5756f4"
const ENTRANCE_ID = "86efd1be-3e73-49a1-8c07-409be9f35b3e"
const SCENE =
	"assembly:/_pro/scenes/atomicforce/freelancer_final_stand/scene_freelancer.entity"
const PARENT_LOCATION = "LOCATION_PARENT_ATOMICFORCE_FREELANCER"
const LOCATION = "LOCATION_ATOMICFORCE_FREELANCER"
const BACKGROUND =
	"images/atomicforce/freelancer_final_stand/background.jpg"

const parentLocation = {
	Id: "LOCATION_PARENT_ATOMICFORCE_FREELANCER",
	DisplayNameLocKey: "",
	GameAsset: "",
	Guid: "25e19f08-6567-5778-9c1d-8140136f0864",
	Type: "location",
	Subtype: "location",
	RMTPrice: -1,
	GamePrice: -1,
	IsPurchasable: false,
	IsPublished: true,
	IsDroppable: false,
	Capabilities: [],
	Qualities: {},
	Properties: {
		Icon: "images/atomicforce/freelancer_final_stand/tile.jpg",
		LockedIcon: "images/atomicforce/freelancer_final_stand/tile.jpg",
		DlcImage: "images/livetile/dlc/tile_hitman3.jpg",
		DlcName: "GAME_STORE_METADATA_S3_GAME_TITLE",
		IsLocked: false,
		UpcomingContent: false,
		UpcomingKey: "UI_MENU_LIVETILE_CONTENT_UPCOMING_HEADLINE",
		Background:
			"images/atomicforce/freelancer_final_stand/background.jpg",
		Order: 0,
		LimitedLoadout: false,
		NormalLoadoutUnlock: "",
		ProgressionKey: "LOCATION_ATOMICFORCE_FREELANCER",
		Season: 1,
		RequiredResources: [
			"[assembly:/_pro/scenes/atomicforce/freelancer_final_stand/scene_freelancer.entity].entitytemplate"
		],
		Entitlements: []
	}
}

const subLocation = {
	Id: "LOCATION_ATOMICFORCE_FREELANCER",
	Guid: "8bc16786-fc0a-4ef3-b242-247e6801222c",
	Type: "location",
	Subtype: "sublocation",
	RMTPrice: -1,
	GamePrice: -1,
	IsPurchasable: false,
	IsPublished: true,
	IsDroppable: false,
	Capabilities: [],
	Qualities: {},
	Properties: {
		ParentLocation: "LOCATION_PARENT_ATOMICFORCE_FREELANCER",
		Icon: "images/atomicforce/freelancer_final_stand/tile.jpg",
		LockedIcon: "images/atomicforce/freelancer_final_stand/tile.jpg",
		DlcImage: "images/livetile/dlc/tile_hitman3.jpg",
		DlcName: "GAME_STORE_METADATA_S3_GAME_TITLE",
		IsLocked: false,
		UpcomingContent: false,
		UpcomingKey: "UI_MENU_LIVETILE_CONTENT_UPCOMING_HEADLINE",
		Background:
			"images/atomicforce/freelancer_final_stand/background.jpg",
		Order: 0,
		LimitedLoadout: false,
		ProgressionKey: "LOCATION_ATOMICFORCE_FREELANCER",
		CreateContractId: "ea93f204-1003-4490-aae6-346ca9b4d0ed",
		HideProgression: false,
		RequiredResources: [
			"[assembly:/_pro/scenes/atomicforce/freelancer_final_stand/scene_freelancer.entity].entitytemplate"
		],
		Entitlements: []
	}
}

const newProgression = () => ({ Xp: 0, Level: 1, PreviouslySeenXp: 0 })

module.exports = function freelancerFinalStand(controller) {
	const { configs, getVersionedConfig } = controller.configManager

	configs.Entrances[SCENE] = [ENTRANCE_ID]
	configs.AgencyPickups[SCENE] = []

	const locations = getVersionedConfig("LocationsData", "h3", false)
	locations.parents[PARENT_LOCATION] = parentLocation
	locations.children[LOCATION] = subLocation

	getVersionedConfig(
		"UserDefault",
		"h3",
		false
	).Extensions.progression.Locations[PARENT_LOCATION] = newProgression()

	// Profiles made before the mod was installed don't have the location yet.
	controller.hooks.onUserLogin.tap(
		"FreelancerFinalStand",
		(gameVersion, userId) => {
			if (gameVersion === "h3") {
				getUserData(
					userId,
					gameVersion
				).Extensions.progression.Locations[PARENT_LOCATION] ??=
					newProgression()
			}
		}
	)

	controller.hooks.contributeCampaigns.tap(
		"FreelancerFinalStand",
		(campaigns, genSingleMission, _genSingleVideo, gameVersion) => {
			if (gameVersion !== "h3") return

			campaigns.push({
				Type: "",
				Name: "UI_CAMPAIGN_ATOMICFORCE_FREELANCER_FINAL_STAND",
				Image: "",
				BackgroundImage: BACKGROUND,
				Properties: { BackgroundImage: BACKGROUND },
				StoryData: [genSingleMission(CONTRACT_ID, gameVersion)]
			})
		}
	)

	log(LogLevel.INFO, "Freelancer: Final Stand loaded.", "plugins")
}
