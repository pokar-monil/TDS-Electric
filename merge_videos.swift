import Foundation
import AVFoundation

let base = URL(fileURLWithPath: "/Users/monilpokar/Desktop/Code Base/TDS Electric")
let inputFiles = [
  "5900940-uhd_3840_2160_30fps.mp4",
  "13123416_1080_1920_30fps.mp4"
]
let outputURL = base.appendingPathComponent("hero-showroom-merged.mov")

let composition = AVMutableComposition()
guard let compVideoTrack = composition.addMutableTrack(withMediaType: .video, preferredTrackID: kCMPersistentTrackID_Invalid) else {
  fatalError("Could not create composition video track")
}

var cursor = CMTime.zero
for file in inputFiles {
  let url = base.appendingPathComponent(file)
  let asset = AVAsset(url: url)
  guard let sourceVideoTrack = asset.tracks(withMediaType: .video).first else { continue }
  try compVideoTrack.insertTimeRange(CMTimeRange(start: .zero, duration: asset.duration), of: sourceVideoTrack, at: cursor)
  cursor = CMTimeAdd(cursor, asset.duration)
}

if FileManager.default.fileExists(atPath: outputURL.path) {
  try? FileManager.default.removeItem(at: outputURL)
}

guard let exporter = AVAssetExportSession(asset: composition, presetName: AVAssetExportPresetPassthrough) else {
  fatalError("Could not create export session")
}

exporter.outputURL = outputURL
exporter.outputFileType = .mov
exporter.shouldOptimizeForNetworkUse = true

let group = DispatchGroup()
group.enter()
exporter.exportAsynchronously { group.leave() }
group.wait()

switch exporter.status {
case .completed:
  print("MERGED_OK:", outputURL.path)
case .failed:
  print("MERGE_FAILED:", exporter.error?.localizedDescription ?? "unknown")
case .cancelled:
  print("MERGE_CANCELLED")
default:
  print("MERGE_STATUS:", exporter.status.rawValue)
}
