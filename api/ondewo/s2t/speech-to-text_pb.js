// source: ondewo/s2t/speech-to-text.proto
/**
 * @fileoverview
 * @enhanceable
 * @suppress {missingRequire} reports error on implicit type usages.
 * @suppress {messageConventions} JS Compiler reports an error if a variable or
 *     field starts with 'MSG_' and isn't a translatable message.
 * @public
 */
// GENERATED CODE -- DO NOT EDIT!
/* eslint-disable */
// @ts-nocheck

var jspb = require('google-protobuf');
var goog = jspb;
var global =
    (typeof globalThis !== 'undefined' && globalThis) ||
    (typeof window !== 'undefined' && window) ||
    (typeof global !== 'undefined' && global) ||
    (typeof self !== 'undefined' && self) ||
    (function () { return this; }).call(null) ||
    Function('return this')();

var google_protobuf_empty_pb = require('google-protobuf/google/protobuf/empty_pb.js');
goog.object.extend(proto, google_protobuf_empty_pb);
var google_protobuf_struct_pb = require('google-protobuf/google/protobuf/struct_pb.js');
goog.object.extend(proto, google_protobuf_struct_pb);
goog.exportSymbol('proto.ondewo.s2t.AcousticModels', null, global);
goog.exportSymbol('proto.ondewo.s2t.AddDataToUserLanguageModelRequest', null, global);
goog.exportSymbol('proto.ondewo.s2t.CkptFile', null, global);
goog.exportSymbol('proto.ondewo.s2t.CreateUserLanguageModelRequest', null, global);
goog.exportSymbol('proto.ondewo.s2t.Decoding', null, global);
goog.exportSymbol('proto.ondewo.s2t.DeleteUserLanguageModelRequest', null, global);
goog.exportSymbol('proto.ondewo.s2t.InferenceBackend', null, global);
goog.exportSymbol('proto.ondewo.s2t.LanguageModelPipelineId', null, global);
goog.exportSymbol('proto.ondewo.s2t.LanguageModels', null, global);
goog.exportSymbol('proto.ondewo.s2t.ListS2tDomainsRequest', null, global);
goog.exportSymbol('proto.ondewo.s2t.ListS2tDomainsResponse', null, global);
goog.exportSymbol('proto.ondewo.s2t.ListS2tLanguageModelsRequest', null, global);
goog.exportSymbol('proto.ondewo.s2t.ListS2tLanguageModelsResponse', null, global);
goog.exportSymbol('proto.ondewo.s2t.ListS2tLanguagesRequest', null, global);
goog.exportSymbol('proto.ondewo.s2t.ListS2tLanguagesResponse', null, global);
goog.exportSymbol('proto.ondewo.s2t.ListS2tNormalizationPipelinesRequest', null, global);
goog.exportSymbol('proto.ondewo.s2t.ListS2tNormalizationPipelinesResponse', null, global);
goog.exportSymbol('proto.ondewo.s2t.ListS2tPipelinesRequest', null, global);
goog.exportSymbol('proto.ondewo.s2t.ListS2tPipelinesResponse', null, global);
goog.exportSymbol('proto.ondewo.s2t.Logging', null, global);
goog.exportSymbol('proto.ondewo.s2t.NemotronStreaming', null, global);
goog.exportSymbol('proto.ondewo.s2t.OpenaiLlmOptions', null, global);
goog.exportSymbol('proto.ondewo.s2t.Parakeet', null, global);
goog.exportSymbol('proto.ondewo.s2t.PostProcessing', null, global);
goog.exportSymbol('proto.ondewo.s2t.PostProcessingOptions', null, global);
goog.exportSymbol('proto.ondewo.s2t.PostProcessors', null, global);
goog.exportSymbol('proto.ondewo.s2t.ProcessingMetrics', null, global);
goog.exportSymbol('proto.ondewo.s2t.ProcessingStep', null, global);
goog.exportSymbol('proto.ondewo.s2t.PtFiles', null, global);
goog.exportSymbol('proto.ondewo.s2t.Pyannote', null, global);
goog.exportSymbol('proto.ondewo.s2t.ReasoningEffort', null, global);
goog.exportSymbol('proto.ondewo.s2t.S2tCloudProviderConfig', null, global);
goog.exportSymbol('proto.ondewo.s2t.S2tCloudProviderConfigAmazon', null, global);
goog.exportSymbol('proto.ondewo.s2t.S2tCloudProviderConfigDeepgram', null, global);
goog.exportSymbol('proto.ondewo.s2t.S2tCloudProviderConfigGoogle', null, global);
goog.exportSymbol('proto.ondewo.s2t.S2tCloudProviderConfigMicrosoft', null, global);
goog.exportSymbol('proto.ondewo.s2t.S2tCloudServiceAmazon', null, global);
goog.exportSymbol('proto.ondewo.s2t.S2tCloudServiceDeepgram', null, global);
goog.exportSymbol('proto.ondewo.s2t.S2tCloudServiceGoogle', null, global);
goog.exportSymbol('proto.ondewo.s2t.S2tCloudServiceMicrosoft', null, global);
goog.exportSymbol('proto.ondewo.s2t.S2tDescription', null, global);
goog.exportSymbol('proto.ondewo.s2t.S2tGetServiceInfoResponse', null, global);
goog.exportSymbol('proto.ondewo.s2t.S2tInference', null, global);
goog.exportSymbol('proto.ondewo.s2t.S2tLlmPostProcessing', null, global);
goog.exportSymbol('proto.ondewo.s2t.S2tLlmPostProcessingInverseNormalizationOptions', null, global);
goog.exportSymbol('proto.ondewo.s2t.S2tLlmPostProcessingNormalizationOptions', null, global);
goog.exportSymbol('proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions', null, global);
goog.exportSymbol('proto.ondewo.s2t.S2tLlmPostProcessingSummarizationOptions', null, global);
goog.exportSymbol('proto.ondewo.s2t.S2tLlmPostProcessingTranslationOptions', null, global);
goog.exportSymbol('proto.ondewo.s2t.S2tNormalization', null, global);
goog.exportSymbol('proto.ondewo.s2t.S2tPipelineId', null, global);
goog.exportSymbol('proto.ondewo.s2t.ServiceTier', null, global);
goog.exportSymbol('proto.ondewo.s2t.Silero', null, global);
goog.exportSymbol('proto.ondewo.s2t.Speech2TextConfig', null, global);
goog.exportSymbol('proto.ondewo.s2t.StreamingServer', null, global);
goog.exportSymbol('proto.ondewo.s2t.StreamingSpeechRecognition', null, global);
goog.exportSymbol('proto.ondewo.s2t.SymSpell', null, global);
goog.exportSymbol('proto.ondewo.s2t.TrainUserLanguageModelRequest', null, global);
goog.exportSymbol('proto.ondewo.s2t.TranscribeFileRequest', null, global);
goog.exportSymbol('proto.ondewo.s2t.TranscribeFileResponse', null, global);
goog.exportSymbol('proto.ondewo.s2t.TranscribeRequestConfig', null, global);
goog.exportSymbol('proto.ondewo.s2t.TranscribeRequestConfig.OneofLanguageModelNameCase', null, global);
goog.exportSymbol('proto.ondewo.s2t.TranscribeRequestConfig.OneofPostProcessingCase', null, global);
goog.exportSymbol('proto.ondewo.s2t.TranscribeRequestConfig.OneofReturnOptionsCase', null, global);
goog.exportSymbol('proto.ondewo.s2t.TranscribeRequestConfig.OneofUtteranceDetectionCase', null, global);
goog.exportSymbol('proto.ondewo.s2t.TranscribeRequestConfig.VoiceActivityDetectionCase', null, global);
goog.exportSymbol('proto.ondewo.s2t.TranscribeStreamRequest', null, global);
goog.exportSymbol('proto.ondewo.s2t.TranscribeStreamResponse', null, global);
goog.exportSymbol('proto.ondewo.s2t.TranscribeStreamResponse.OneofConfigCase', null, global);
goog.exportSymbol('proto.ondewo.s2t.Transcription', null, global);
goog.exportSymbol('proto.ondewo.s2t.TranscriptionAlternative', null, global);
goog.exportSymbol('proto.ondewo.s2t.TranscriptionReturnOptions', null, global);
goog.exportSymbol('proto.ondewo.s2t.TsdMethod', null, global);
goog.exportSymbol('proto.ondewo.s2t.TurnDecision', null, global);
goog.exportSymbol('proto.ondewo.s2t.TurnDecision.Outcome', null, global);
goog.exportSymbol('proto.ondewo.s2t.TurnDecision.TurnDetector', null, global);
goog.exportSymbol('proto.ondewo.s2t.TurnDetectionChatLlmOptions', null, global);
goog.exportSymbol('proto.ondewo.s2t.TurnDetectionContextTurn', null, global);
goog.exportSymbol('proto.ondewo.s2t.TurnDetectionContextTurn.Role', null, global);
goog.exportSymbol('proto.ondewo.s2t.TurnDetectionConversationContext', null, global);
goog.exportSymbol('proto.ondewo.s2t.TurnDetectionEndOfUtteranceLlmOptions', null, global);
goog.exportSymbol('proto.ondewo.s2t.TurnDetectionHoldBand', null, global);
goog.exportSymbol('proto.ondewo.s2t.TurnDetectionHoldBands', null, global);
goog.exportSymbol('proto.ondewo.s2t.TurnDetectionOndewoDeFusionOptions', null, global);
goog.exportSymbol('proto.ondewo.s2t.TurnDetectionOndewoDeOptions', null, global);
goog.exportSymbol('proto.ondewo.s2t.TurnDetectionOptions', null, global);
goog.exportSymbol('proto.ondewo.s2t.TurnDetectionOptions.OneofTurnDetectorCase', null, global);
goog.exportSymbol('proto.ondewo.s2t.TurnDetectionPipecatSmartTurnOptions', null, global);
goog.exportSymbol('proto.ondewo.s2t.UtteranceDetectionOptions', null, global);
goog.exportSymbol('proto.ondewo.s2t.UtteranceDetectionOptions.OneofTranscribeNotFinalCase', null, global);
goog.exportSymbol('proto.ondewo.s2t.UtteranceDetectionOptions.OneofTurnDetectionCase', null, global);
goog.exportSymbol('proto.ondewo.s2t.VadMethod', null, global);
goog.exportSymbol('proto.ondewo.s2t.Verbosity', null, global);
goog.exportSymbol('proto.ondewo.s2t.VoiceActivityDetection', null, global);
goog.exportSymbol('proto.ondewo.s2t.Wav2Vec', null, global);
goog.exportSymbol('proto.ondewo.s2t.Wav2VecTriton', null, global);
goog.exportSymbol('proto.ondewo.s2t.WespeakerTsd', null, global);
goog.exportSymbol('proto.ondewo.s2t.Whisper', null, global);
goog.exportSymbol('proto.ondewo.s2t.WhisperTriton', null, global);
goog.exportSymbol('proto.ondewo.s2t.WordAlternative', null, global);
goog.exportSymbol('proto.ondewo.s2t.WordDetail', null, global);
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.ondewo.s2t.TranscribeRequestConfig = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, proto.ondewo.s2t.TranscribeRequestConfig.oneofGroups_);
};
goog.inherits(proto.ondewo.s2t.TranscribeRequestConfig, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.ondewo.s2t.TranscribeRequestConfig.displayName = 'proto.ondewo.s2t.TranscribeRequestConfig';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.ondewo.s2t.S2tCloudProviderConfig = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.ondewo.s2t.S2tCloudProviderConfig, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.ondewo.s2t.S2tCloudProviderConfig.displayName = 'proto.ondewo.s2t.S2tCloudProviderConfig';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.ondewo.s2t.S2tCloudProviderConfigAmazon = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.ondewo.s2t.S2tCloudProviderConfigAmazon, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.ondewo.s2t.S2tCloudProviderConfigAmazon.displayName = 'proto.ondewo.s2t.S2tCloudProviderConfigAmazon';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.ondewo.s2t.S2tCloudProviderConfigDeepgram = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.ondewo.s2t.S2tCloudProviderConfigDeepgram, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.ondewo.s2t.S2tCloudProviderConfigDeepgram.displayName = 'proto.ondewo.s2t.S2tCloudProviderConfigDeepgram';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.ondewo.s2t.S2tCloudProviderConfigGoogle = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.ondewo.s2t.S2tCloudProviderConfigGoogle, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.ondewo.s2t.S2tCloudProviderConfigGoogle.displayName = 'proto.ondewo.s2t.S2tCloudProviderConfigGoogle';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.ondewo.s2t.S2tCloudProviderConfigMicrosoft = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.ondewo.s2t.S2tCloudProviderConfigMicrosoft, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.ondewo.s2t.S2tCloudProviderConfigMicrosoft.displayName = 'proto.ondewo.s2t.S2tCloudProviderConfigMicrosoft';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.ondewo.s2t.TranscriptionReturnOptions = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.ondewo.s2t.TranscriptionReturnOptions, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.ondewo.s2t.TranscriptionReturnOptions.displayName = 'proto.ondewo.s2t.TranscriptionReturnOptions';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.ondewo.s2t.UtteranceDetectionOptions = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, proto.ondewo.s2t.UtteranceDetectionOptions.oneofGroups_);
};
goog.inherits(proto.ondewo.s2t.UtteranceDetectionOptions, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.ondewo.s2t.UtteranceDetectionOptions.displayName = 'proto.ondewo.s2t.UtteranceDetectionOptions';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.ondewo.s2t.PostProcessingOptions = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.ondewo.s2t.PostProcessingOptions, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.ondewo.s2t.PostProcessingOptions.displayName = 'proto.ondewo.s2t.PostProcessingOptions';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.ondewo.s2t.Transcription = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, proto.ondewo.s2t.Transcription.repeatedFields_, null);
};
goog.inherits(proto.ondewo.s2t.Transcription, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.ondewo.s2t.Transcription.displayName = 'proto.ondewo.s2t.Transcription';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.ondewo.s2t.TranscriptionAlternative = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, proto.ondewo.s2t.TranscriptionAlternative.repeatedFields_, null);
};
goog.inherits(proto.ondewo.s2t.TranscriptionAlternative, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.ondewo.s2t.TranscriptionAlternative.displayName = 'proto.ondewo.s2t.TranscriptionAlternative';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.ondewo.s2t.WordDetail = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, proto.ondewo.s2t.WordDetail.repeatedFields_, null);
};
goog.inherits(proto.ondewo.s2t.WordDetail, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.ondewo.s2t.WordDetail.displayName = 'proto.ondewo.s2t.WordDetail';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.ondewo.s2t.WordAlternative = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.ondewo.s2t.WordAlternative, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.ondewo.s2t.WordAlternative.displayName = 'proto.ondewo.s2t.WordAlternative';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.ondewo.s2t.TranscribeStreamRequest = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.ondewo.s2t.TranscribeStreamRequest, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.ondewo.s2t.TranscribeStreamRequest.displayName = 'proto.ondewo.s2t.TranscribeStreamRequest';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.ondewo.s2t.TranscribeStreamResponse = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, proto.ondewo.s2t.TranscribeStreamResponse.repeatedFields_, proto.ondewo.s2t.TranscribeStreamResponse.oneofGroups_);
};
goog.inherits(proto.ondewo.s2t.TranscribeStreamResponse, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.ondewo.s2t.TranscribeStreamResponse.displayName = 'proto.ondewo.s2t.TranscribeStreamResponse';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.ondewo.s2t.TurnDecision = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.ondewo.s2t.TurnDecision, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.ondewo.s2t.TurnDecision.displayName = 'proto.ondewo.s2t.TurnDecision';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.ondewo.s2t.TranscribeFileRequest = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.ondewo.s2t.TranscribeFileRequest, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.ondewo.s2t.TranscribeFileRequest.displayName = 'proto.ondewo.s2t.TranscribeFileRequest';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.ondewo.s2t.TranscribeFileResponse = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, proto.ondewo.s2t.TranscribeFileResponse.repeatedFields_, null);
};
goog.inherits(proto.ondewo.s2t.TranscribeFileResponse, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.ondewo.s2t.TranscribeFileResponse.displayName = 'proto.ondewo.s2t.TranscribeFileResponse';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.ondewo.s2t.ProcessingMetrics = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, proto.ondewo.s2t.ProcessingMetrics.repeatedFields_, null);
};
goog.inherits(proto.ondewo.s2t.ProcessingMetrics, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.ondewo.s2t.ProcessingMetrics.displayName = 'proto.ondewo.s2t.ProcessingMetrics';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.ondewo.s2t.ProcessingStep = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.ondewo.s2t.ProcessingStep, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.ondewo.s2t.ProcessingStep.displayName = 'proto.ondewo.s2t.ProcessingStep';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.ondewo.s2t.S2tPipelineId = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.ondewo.s2t.S2tPipelineId, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.ondewo.s2t.S2tPipelineId.displayName = 'proto.ondewo.s2t.S2tPipelineId';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.ondewo.s2t.ListS2tPipelinesRequest = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, proto.ondewo.s2t.ListS2tPipelinesRequest.repeatedFields_, null);
};
goog.inherits(proto.ondewo.s2t.ListS2tPipelinesRequest, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.ondewo.s2t.ListS2tPipelinesRequest.displayName = 'proto.ondewo.s2t.ListS2tPipelinesRequest';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.ondewo.s2t.ListS2tPipelinesResponse = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, proto.ondewo.s2t.ListS2tPipelinesResponse.repeatedFields_, null);
};
goog.inherits(proto.ondewo.s2t.ListS2tPipelinesResponse, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.ondewo.s2t.ListS2tPipelinesResponse.displayName = 'proto.ondewo.s2t.ListS2tPipelinesResponse';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.ondewo.s2t.ListS2tLanguagesRequest = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, proto.ondewo.s2t.ListS2tLanguagesRequest.repeatedFields_, null);
};
goog.inherits(proto.ondewo.s2t.ListS2tLanguagesRequest, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.ondewo.s2t.ListS2tLanguagesRequest.displayName = 'proto.ondewo.s2t.ListS2tLanguagesRequest';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.ondewo.s2t.ListS2tLanguagesResponse = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, proto.ondewo.s2t.ListS2tLanguagesResponse.repeatedFields_, null);
};
goog.inherits(proto.ondewo.s2t.ListS2tLanguagesResponse, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.ondewo.s2t.ListS2tLanguagesResponse.displayName = 'proto.ondewo.s2t.ListS2tLanguagesResponse';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.ondewo.s2t.ListS2tDomainsRequest = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, proto.ondewo.s2t.ListS2tDomainsRequest.repeatedFields_, null);
};
goog.inherits(proto.ondewo.s2t.ListS2tDomainsRequest, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.ondewo.s2t.ListS2tDomainsRequest.displayName = 'proto.ondewo.s2t.ListS2tDomainsRequest';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.ondewo.s2t.ListS2tDomainsResponse = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, proto.ondewo.s2t.ListS2tDomainsResponse.repeatedFields_, null);
};
goog.inherits(proto.ondewo.s2t.ListS2tDomainsResponse, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.ondewo.s2t.ListS2tDomainsResponse.displayName = 'proto.ondewo.s2t.ListS2tDomainsResponse';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.ondewo.s2t.S2tGetServiceInfoResponse = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.ondewo.s2t.S2tGetServiceInfoResponse, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.ondewo.s2t.S2tGetServiceInfoResponse.displayName = 'proto.ondewo.s2t.S2tGetServiceInfoResponse';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.ondewo.s2t.Speech2TextConfig = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.ondewo.s2t.Speech2TextConfig, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.ondewo.s2t.Speech2TextConfig.displayName = 'proto.ondewo.s2t.Speech2TextConfig';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.ondewo.s2t.S2tDescription = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.ondewo.s2t.S2tDescription, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.ondewo.s2t.S2tDescription.displayName = 'proto.ondewo.s2t.S2tDescription';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.ondewo.s2t.S2tInference = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.ondewo.s2t.S2tInference, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.ondewo.s2t.S2tInference.displayName = 'proto.ondewo.s2t.S2tInference';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.ondewo.s2t.AcousticModels = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.ondewo.s2t.AcousticModels, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.ondewo.s2t.AcousticModels.displayName = 'proto.ondewo.s2t.AcousticModels';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.ondewo.s2t.S2tCloudServiceAmazon = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.ondewo.s2t.S2tCloudServiceAmazon, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.ondewo.s2t.S2tCloudServiceAmazon.displayName = 'proto.ondewo.s2t.S2tCloudServiceAmazon';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.ondewo.s2t.S2tCloudServiceDeepgram = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.ondewo.s2t.S2tCloudServiceDeepgram, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.ondewo.s2t.S2tCloudServiceDeepgram.displayName = 'proto.ondewo.s2t.S2tCloudServiceDeepgram';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.ondewo.s2t.S2tCloudServiceGoogle = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.ondewo.s2t.S2tCloudServiceGoogle, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.ondewo.s2t.S2tCloudServiceGoogle.displayName = 'proto.ondewo.s2t.S2tCloudServiceGoogle';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.ondewo.s2t.S2tCloudServiceMicrosoft = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.ondewo.s2t.S2tCloudServiceMicrosoft, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.ondewo.s2t.S2tCloudServiceMicrosoft.displayName = 'proto.ondewo.s2t.S2tCloudServiceMicrosoft';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.ondewo.s2t.Whisper = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.ondewo.s2t.Whisper, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.ondewo.s2t.Whisper.displayName = 'proto.ondewo.s2t.Whisper';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.ondewo.s2t.WhisperTriton = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.ondewo.s2t.WhisperTriton, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.ondewo.s2t.WhisperTriton.displayName = 'proto.ondewo.s2t.WhisperTriton';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.ondewo.s2t.Wav2Vec = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.ondewo.s2t.Wav2Vec, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.ondewo.s2t.Wav2Vec.displayName = 'proto.ondewo.s2t.Wav2Vec';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.ondewo.s2t.Wav2VecTriton = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.ondewo.s2t.Wav2VecTriton, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.ondewo.s2t.Wav2VecTriton.displayName = 'proto.ondewo.s2t.Wav2VecTriton';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.ondewo.s2t.Parakeet = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.ondewo.s2t.Parakeet, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.ondewo.s2t.Parakeet.displayName = 'proto.ondewo.s2t.Parakeet';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.ondewo.s2t.NemotronStreaming = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.ondewo.s2t.NemotronStreaming, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.ondewo.s2t.NemotronStreaming.displayName = 'proto.ondewo.s2t.NemotronStreaming';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.ondewo.s2t.PtFiles = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.ondewo.s2t.PtFiles, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.ondewo.s2t.PtFiles.displayName = 'proto.ondewo.s2t.PtFiles';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.ondewo.s2t.CkptFile = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.ondewo.s2t.CkptFile, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.ondewo.s2t.CkptFile.displayName = 'proto.ondewo.s2t.CkptFile';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.ondewo.s2t.LanguageModels = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.ondewo.s2t.LanguageModels, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.ondewo.s2t.LanguageModels.displayName = 'proto.ondewo.s2t.LanguageModels';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.ondewo.s2t.StreamingServer = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.ondewo.s2t.StreamingServer, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.ondewo.s2t.StreamingServer.displayName = 'proto.ondewo.s2t.StreamingServer';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.ondewo.s2t.StreamingSpeechRecognition = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.ondewo.s2t.StreamingSpeechRecognition, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.ondewo.s2t.StreamingSpeechRecognition.displayName = 'proto.ondewo.s2t.StreamingSpeechRecognition';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.ondewo.s2t.TurnDetectionOptions = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, proto.ondewo.s2t.TurnDetectionOptions.oneofGroups_);
};
goog.inherits(proto.ondewo.s2t.TurnDetectionOptions, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.ondewo.s2t.TurnDetectionOptions.displayName = 'proto.ondewo.s2t.TurnDetectionOptions';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.ondewo.s2t.TurnDetectionChatLlmOptions = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.ondewo.s2t.TurnDetectionChatLlmOptions, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.ondewo.s2t.TurnDetectionChatLlmOptions.displayName = 'proto.ondewo.s2t.TurnDetectionChatLlmOptions';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.ondewo.s2t.TurnDetectionEndOfUtteranceLlmOptions = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.ondewo.s2t.TurnDetectionEndOfUtteranceLlmOptions, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.ondewo.s2t.TurnDetectionEndOfUtteranceLlmOptions.displayName = 'proto.ondewo.s2t.TurnDetectionEndOfUtteranceLlmOptions';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.ondewo.s2t.TurnDetectionOndewoDeOptions = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.ondewo.s2t.TurnDetectionOndewoDeOptions, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.ondewo.s2t.TurnDetectionOndewoDeOptions.displayName = 'proto.ondewo.s2t.TurnDetectionOndewoDeOptions';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.ondewo.s2t.TurnDetectionOndewoDeFusionOptions = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.ondewo.s2t.TurnDetectionOndewoDeFusionOptions, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.ondewo.s2t.TurnDetectionOndewoDeFusionOptions.displayName = 'proto.ondewo.s2t.TurnDetectionOndewoDeFusionOptions';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.ondewo.s2t.TurnDetectionPipecatSmartTurnOptions = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.ondewo.s2t.TurnDetectionPipecatSmartTurnOptions, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.ondewo.s2t.TurnDetectionPipecatSmartTurnOptions.displayName = 'proto.ondewo.s2t.TurnDetectionPipecatSmartTurnOptions';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.ondewo.s2t.TurnDetectionConversationContext = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, proto.ondewo.s2t.TurnDetectionConversationContext.repeatedFields_, null);
};
goog.inherits(proto.ondewo.s2t.TurnDetectionConversationContext, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.ondewo.s2t.TurnDetectionConversationContext.displayName = 'proto.ondewo.s2t.TurnDetectionConversationContext';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.ondewo.s2t.TurnDetectionContextTurn = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.ondewo.s2t.TurnDetectionContextTurn, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.ondewo.s2t.TurnDetectionContextTurn.displayName = 'proto.ondewo.s2t.TurnDetectionContextTurn';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.ondewo.s2t.TurnDetectionHoldBands = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, proto.ondewo.s2t.TurnDetectionHoldBands.repeatedFields_, null);
};
goog.inherits(proto.ondewo.s2t.TurnDetectionHoldBands, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.ondewo.s2t.TurnDetectionHoldBands.displayName = 'proto.ondewo.s2t.TurnDetectionHoldBands';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.ondewo.s2t.TurnDetectionHoldBand = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.ondewo.s2t.TurnDetectionHoldBand, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.ondewo.s2t.TurnDetectionHoldBand.displayName = 'proto.ondewo.s2t.TurnDetectionHoldBand';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.ondewo.s2t.OpenaiLlmOptions = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, proto.ondewo.s2t.OpenaiLlmOptions.repeatedFields_, null);
};
goog.inherits(proto.ondewo.s2t.OpenaiLlmOptions, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.ondewo.s2t.OpenaiLlmOptions.displayName = 'proto.ondewo.s2t.OpenaiLlmOptions';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.ondewo.s2t.VoiceActivityDetection = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.ondewo.s2t.VoiceActivityDetection, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.ondewo.s2t.VoiceActivityDetection.displayName = 'proto.ondewo.s2t.VoiceActivityDetection';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.ondewo.s2t.Pyannote = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.ondewo.s2t.Pyannote, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.ondewo.s2t.Pyannote.displayName = 'proto.ondewo.s2t.Pyannote';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.ondewo.s2t.Silero = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.ondewo.s2t.Silero, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.ondewo.s2t.Silero.displayName = 'proto.ondewo.s2t.Silero';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.ondewo.s2t.WespeakerTsd = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.ondewo.s2t.WespeakerTsd, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.ondewo.s2t.WespeakerTsd.displayName = 'proto.ondewo.s2t.WespeakerTsd';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.ondewo.s2t.PostProcessing = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, proto.ondewo.s2t.PostProcessing.repeatedFields_, null);
};
goog.inherits(proto.ondewo.s2t.PostProcessing, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.ondewo.s2t.PostProcessing.displayName = 'proto.ondewo.s2t.PostProcessing';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.ondewo.s2t.PostProcessors = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.ondewo.s2t.PostProcessors, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.ondewo.s2t.PostProcessors.displayName = 'proto.ondewo.s2t.PostProcessors';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.ondewo.s2t.SymSpell = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.ondewo.s2t.SymSpell, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.ondewo.s2t.SymSpell.displayName = 'proto.ondewo.s2t.SymSpell';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.ondewo.s2t.S2tNormalization = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, proto.ondewo.s2t.S2tNormalization.repeatedFields_, null);
};
goog.inherits(proto.ondewo.s2t.S2tNormalization, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.ondewo.s2t.S2tNormalization.displayName = 'proto.ondewo.s2t.S2tNormalization';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.ondewo.s2t.S2tLlmPostProcessing = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.ondewo.s2t.S2tLlmPostProcessing, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.ondewo.s2t.S2tLlmPostProcessing.displayName = 'proto.ondewo.s2t.S2tLlmPostProcessing';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.ondewo.s2t.S2tLlmPostProcessingTranslationOptions = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.ondewo.s2t.S2tLlmPostProcessingTranslationOptions, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.ondewo.s2t.S2tLlmPostProcessingTranslationOptions.displayName = 'proto.ondewo.s2t.S2tLlmPostProcessingTranslationOptions';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.ondewo.s2t.S2tLlmPostProcessingInverseNormalizationOptions = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.ondewo.s2t.S2tLlmPostProcessingInverseNormalizationOptions, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.ondewo.s2t.S2tLlmPostProcessingInverseNormalizationOptions.displayName = 'proto.ondewo.s2t.S2tLlmPostProcessingInverseNormalizationOptions';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.ondewo.s2t.S2tLlmPostProcessingNormalizationOptions = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.ondewo.s2t.S2tLlmPostProcessingNormalizationOptions, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.ondewo.s2t.S2tLlmPostProcessingNormalizationOptions.displayName = 'proto.ondewo.s2t.S2tLlmPostProcessingNormalizationOptions';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.ondewo.s2t.S2tLlmPostProcessingSummarizationOptions = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.ondewo.s2t.S2tLlmPostProcessingSummarizationOptions, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.ondewo.s2t.S2tLlmPostProcessingSummarizationOptions.displayName = 'proto.ondewo.s2t.S2tLlmPostProcessingSummarizationOptions';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions.displayName = 'proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.ondewo.s2t.Logging = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.ondewo.s2t.Logging, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.ondewo.s2t.Logging.displayName = 'proto.ondewo.s2t.Logging';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.ondewo.s2t.ListS2tLanguageModelsRequest = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, proto.ondewo.s2t.ListS2tLanguageModelsRequest.repeatedFields_, null);
};
goog.inherits(proto.ondewo.s2t.ListS2tLanguageModelsRequest, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.ondewo.s2t.ListS2tLanguageModelsRequest.displayName = 'proto.ondewo.s2t.ListS2tLanguageModelsRequest';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.ondewo.s2t.LanguageModelPipelineId = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, proto.ondewo.s2t.LanguageModelPipelineId.repeatedFields_, null);
};
goog.inherits(proto.ondewo.s2t.LanguageModelPipelineId, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.ondewo.s2t.LanguageModelPipelineId.displayName = 'proto.ondewo.s2t.LanguageModelPipelineId';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.ondewo.s2t.ListS2tLanguageModelsResponse = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, proto.ondewo.s2t.ListS2tLanguageModelsResponse.repeatedFields_, null);
};
goog.inherits(proto.ondewo.s2t.ListS2tLanguageModelsResponse, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.ondewo.s2t.ListS2tLanguageModelsResponse.displayName = 'proto.ondewo.s2t.ListS2tLanguageModelsResponse';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.ondewo.s2t.CreateUserLanguageModelRequest = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.ondewo.s2t.CreateUserLanguageModelRequest, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.ondewo.s2t.CreateUserLanguageModelRequest.displayName = 'proto.ondewo.s2t.CreateUserLanguageModelRequest';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.ondewo.s2t.DeleteUserLanguageModelRequest = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.ondewo.s2t.DeleteUserLanguageModelRequest, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.ondewo.s2t.DeleteUserLanguageModelRequest.displayName = 'proto.ondewo.s2t.DeleteUserLanguageModelRequest';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.ondewo.s2t.AddDataToUserLanguageModelRequest = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.ondewo.s2t.AddDataToUserLanguageModelRequest, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.ondewo.s2t.AddDataToUserLanguageModelRequest.displayName = 'proto.ondewo.s2t.AddDataToUserLanguageModelRequest';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.ondewo.s2t.TrainUserLanguageModelRequest = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.ondewo.s2t.TrainUserLanguageModelRequest, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.ondewo.s2t.TrainUserLanguageModelRequest.displayName = 'proto.ondewo.s2t.TrainUserLanguageModelRequest';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.ondewo.s2t.ListS2tNormalizationPipelinesRequest = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.ondewo.s2t.ListS2tNormalizationPipelinesRequest, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.ondewo.s2t.ListS2tNormalizationPipelinesRequest.displayName = 'proto.ondewo.s2t.ListS2tNormalizationPipelinesRequest';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.ondewo.s2t.ListS2tNormalizationPipelinesResponse = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, proto.ondewo.s2t.ListS2tNormalizationPipelinesResponse.repeatedFields_, null);
};
goog.inherits(proto.ondewo.s2t.ListS2tNormalizationPipelinesResponse, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.ondewo.s2t.ListS2tNormalizationPipelinesResponse.displayName = 'proto.ondewo.s2t.ListS2tNormalizationPipelinesResponse';
}

/**
 * Oneof group definitions for this message. Each group defines the field
 * numbers belonging to that group. When of these fields' value is set, all
 * other fields in the group are cleared. During deserialization, if multiple
 * fields are encountered for a group, only the last value seen will be kept.
 * @private {!Array<!Array<number>>}
 * @const
 */
proto.ondewo.s2t.TranscribeRequestConfig.oneofGroups_ = [[3],[4],[5],[6,13],[8]];

/**
 * @enum {number}
 */
proto.ondewo.s2t.TranscribeRequestConfig.OneofLanguageModelNameCase = {
  ONEOF_LANGUAGE_MODEL_NAME_NOT_SET: 0,
  LANGUAGE_MODEL_NAME: 3
};

/**
 * @return {proto.ondewo.s2t.TranscribeRequestConfig.OneofLanguageModelNameCase}
 */
proto.ondewo.s2t.TranscribeRequestConfig.prototype.getOneofLanguageModelNameCase = function() {
  return /** @type {proto.ondewo.s2t.TranscribeRequestConfig.OneofLanguageModelNameCase} */(jspb.Message.computeOneofCase(this, proto.ondewo.s2t.TranscribeRequestConfig.oneofGroups_[0]));
};

/**
 * @enum {number}
 */
proto.ondewo.s2t.TranscribeRequestConfig.OneofPostProcessingCase = {
  ONEOF_POST_PROCESSING_NOT_SET: 0,
  POST_PROCESSING: 4
};

/**
 * @return {proto.ondewo.s2t.TranscribeRequestConfig.OneofPostProcessingCase}
 */
proto.ondewo.s2t.TranscribeRequestConfig.prototype.getOneofPostProcessingCase = function() {
  return /** @type {proto.ondewo.s2t.TranscribeRequestConfig.OneofPostProcessingCase} */(jspb.Message.computeOneofCase(this, proto.ondewo.s2t.TranscribeRequestConfig.oneofGroups_[1]));
};

/**
 * @enum {number}
 */
proto.ondewo.s2t.TranscribeRequestConfig.OneofUtteranceDetectionCase = {
  ONEOF_UTTERANCE_DETECTION_NOT_SET: 0,
  UTTERANCE_DETECTION: 5
};

/**
 * @return {proto.ondewo.s2t.TranscribeRequestConfig.OneofUtteranceDetectionCase}
 */
proto.ondewo.s2t.TranscribeRequestConfig.prototype.getOneofUtteranceDetectionCase = function() {
  return /** @type {proto.ondewo.s2t.TranscribeRequestConfig.OneofUtteranceDetectionCase} */(jspb.Message.computeOneofCase(this, proto.ondewo.s2t.TranscribeRequestConfig.oneofGroups_[2]));
};

/**
 * @enum {number}
 */
proto.ondewo.s2t.TranscribeRequestConfig.VoiceActivityDetectionCase = {
  VOICE_ACTIVITY_DETECTION_NOT_SET: 0,
  PYANNOTE: 6,
  SILERO: 13
};

/**
 * @return {proto.ondewo.s2t.TranscribeRequestConfig.VoiceActivityDetectionCase}
 */
proto.ondewo.s2t.TranscribeRequestConfig.prototype.getVoiceActivityDetectionCase = function() {
  return /** @type {proto.ondewo.s2t.TranscribeRequestConfig.VoiceActivityDetectionCase} */(jspb.Message.computeOneofCase(this, proto.ondewo.s2t.TranscribeRequestConfig.oneofGroups_[3]));
};

/**
 * @enum {number}
 */
proto.ondewo.s2t.TranscribeRequestConfig.OneofReturnOptionsCase = {
  ONEOF_RETURN_OPTIONS_NOT_SET: 0,
  RETURN_OPTIONS: 8
};

/**
 * @return {proto.ondewo.s2t.TranscribeRequestConfig.OneofReturnOptionsCase}
 */
proto.ondewo.s2t.TranscribeRequestConfig.prototype.getOneofReturnOptionsCase = function() {
  return /** @type {proto.ondewo.s2t.TranscribeRequestConfig.OneofReturnOptionsCase} */(jspb.Message.computeOneofCase(this, proto.ondewo.s2t.TranscribeRequestConfig.oneofGroups_[4]));
};



if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.ondewo.s2t.TranscribeRequestConfig.prototype.toObject = function(opt_includeInstance) {
  return proto.ondewo.s2t.TranscribeRequestConfig.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.ondewo.s2t.TranscribeRequestConfig} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.TranscribeRequestConfig.toObject = function(includeInstance, msg) {
  var f, obj = {
s2tPipelineId: jspb.Message.getFieldWithDefault(msg, 1, ""),
decoding: jspb.Message.getFieldWithDefault(msg, 2, 0),
languageModelName: (f = jspb.Message.getField(msg, 3)) == null ? undefined : f,
postProcessing: (f = msg.getPostProcessing()) && proto.ondewo.s2t.PostProcessingOptions.toObject(includeInstance, f),
utteranceDetection: (f = msg.getUtteranceDetection()) && proto.ondewo.s2t.UtteranceDetectionOptions.toObject(includeInstance, f),
pyannote: (f = msg.getPyannote()) && proto.ondewo.s2t.Pyannote.toObject(includeInstance, f),
silero: (f = msg.getSilero()) && proto.ondewo.s2t.Silero.toObject(includeInstance, f),
returnOptions: (f = msg.getReturnOptions()) && proto.ondewo.s2t.TranscriptionReturnOptions.toObject(includeInstance, f),
language: (f = jspb.Message.getField(msg, 9)) == null ? undefined : f,
task: (f = jspb.Message.getField(msg, 10)) == null ? undefined : f,
s2tServiceConfig: (f = msg.getS2tServiceConfig()) && google_protobuf_struct_pb.Struct.toObject(includeInstance, f),
s2tCloudProviderConfig: (f = msg.getS2tCloudProviderConfig()) && proto.ondewo.s2t.S2tCloudProviderConfig.toObject(includeInstance, f),
acousticModelLookahead: (f = jspb.Message.getField(msg, 20)) == null ? undefined : f
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.ondewo.s2t.TranscribeRequestConfig}
 */
proto.ondewo.s2t.TranscribeRequestConfig.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.ondewo.s2t.TranscribeRequestConfig;
  return proto.ondewo.s2t.TranscribeRequestConfig.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.ondewo.s2t.TranscribeRequestConfig} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.ondewo.s2t.TranscribeRequestConfig}
 */
proto.ondewo.s2t.TranscribeRequestConfig.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {string} */ (reader.readString());
      msg.setS2tPipelineId(value);
      break;
    case 2:
      var value = /** @type {!proto.ondewo.s2t.Decoding} */ (reader.readEnum());
      msg.setDecoding(value);
      break;
    case 3:
      var value = /** @type {string} */ (reader.readString());
      msg.setLanguageModelName(value);
      break;
    case 4:
      var value = new proto.ondewo.s2t.PostProcessingOptions;
      reader.readMessage(value,proto.ondewo.s2t.PostProcessingOptions.deserializeBinaryFromReader);
      msg.setPostProcessing(value);
      break;
    case 5:
      var value = new proto.ondewo.s2t.UtteranceDetectionOptions;
      reader.readMessage(value,proto.ondewo.s2t.UtteranceDetectionOptions.deserializeBinaryFromReader);
      msg.setUtteranceDetection(value);
      break;
    case 6:
      var value = new proto.ondewo.s2t.Pyannote;
      reader.readMessage(value,proto.ondewo.s2t.Pyannote.deserializeBinaryFromReader);
      msg.setPyannote(value);
      break;
    case 13:
      var value = new proto.ondewo.s2t.Silero;
      reader.readMessage(value,proto.ondewo.s2t.Silero.deserializeBinaryFromReader);
      msg.setSilero(value);
      break;
    case 8:
      var value = new proto.ondewo.s2t.TranscriptionReturnOptions;
      reader.readMessage(value,proto.ondewo.s2t.TranscriptionReturnOptions.deserializeBinaryFromReader);
      msg.setReturnOptions(value);
      break;
    case 9:
      var value = /** @type {string} */ (reader.readString());
      msg.setLanguage(value);
      break;
    case 10:
      var value = /** @type {string} */ (reader.readString());
      msg.setTask(value);
      break;
    case 11:
      var value = new google_protobuf_struct_pb.Struct;
      reader.readMessage(value,google_protobuf_struct_pb.Struct.deserializeBinaryFromReader);
      msg.setS2tServiceConfig(value);
      break;
    case 12:
      var value = new proto.ondewo.s2t.S2tCloudProviderConfig;
      reader.readMessage(value,proto.ondewo.s2t.S2tCloudProviderConfig.deserializeBinaryFromReader);
      msg.setS2tCloudProviderConfig(value);
      break;
    case 20:
      var value = /** @type {number} */ (reader.readInt64());
      msg.setAcousticModelLookahead(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.ondewo.s2t.TranscribeRequestConfig.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.ondewo.s2t.TranscribeRequestConfig.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.ondewo.s2t.TranscribeRequestConfig} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.TranscribeRequestConfig.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getS2tPipelineId();
  if (f.length > 0) {
    writer.writeString(
      1,
      f
    );
  }
  f = message.getDecoding();
  if (f !== 0.0) {
    writer.writeEnum(
      2,
      f
    );
  }
  f = /** @type {string} */ (jspb.Message.getField(message, 3));
  if (f != null) {
    writer.writeString(
      3,
      f
    );
  }
  f = message.getPostProcessing();
  if (f != null) {
    writer.writeMessage(
      4,
      f,
      proto.ondewo.s2t.PostProcessingOptions.serializeBinaryToWriter
    );
  }
  f = message.getUtteranceDetection();
  if (f != null) {
    writer.writeMessage(
      5,
      f,
      proto.ondewo.s2t.UtteranceDetectionOptions.serializeBinaryToWriter
    );
  }
  f = message.getPyannote();
  if (f != null) {
    writer.writeMessage(
      6,
      f,
      proto.ondewo.s2t.Pyannote.serializeBinaryToWriter
    );
  }
  f = message.getSilero();
  if (f != null) {
    writer.writeMessage(
      13,
      f,
      proto.ondewo.s2t.Silero.serializeBinaryToWriter
    );
  }
  f = message.getReturnOptions();
  if (f != null) {
    writer.writeMessage(
      8,
      f,
      proto.ondewo.s2t.TranscriptionReturnOptions.serializeBinaryToWriter
    );
  }
  f = /** @type {string} */ (jspb.Message.getField(message, 9));
  if (f != null) {
    writer.writeString(
      9,
      f
    );
  }
  f = /** @type {string} */ (jspb.Message.getField(message, 10));
  if (f != null) {
    writer.writeString(
      10,
      f
    );
  }
  f = message.getS2tServiceConfig();
  if (f != null) {
    writer.writeMessage(
      11,
      f,
      google_protobuf_struct_pb.Struct.serializeBinaryToWriter
    );
  }
  f = message.getS2tCloudProviderConfig();
  if (f != null) {
    writer.writeMessage(
      12,
      f,
      proto.ondewo.s2t.S2tCloudProviderConfig.serializeBinaryToWriter
    );
  }
  f = /** @type {number} */ (jspb.Message.getField(message, 20));
  if (f != null) {
    writer.writeInt64(
      20,
      f
    );
  }
};


/**
 * optional string s2t_pipeline_id = 1;
 * @return {string}
 */
proto.ondewo.s2t.TranscribeRequestConfig.prototype.getS2tPipelineId = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 1, ""));
};


/**
 * @param {string} value
 * @return {!proto.ondewo.s2t.TranscribeRequestConfig} returns this
 */
proto.ondewo.s2t.TranscribeRequestConfig.prototype.setS2tPipelineId = function(value) {
  return jspb.Message.setProto3StringField(this, 1, value);
};


/**
 * optional Decoding decoding = 2;
 * @return {!proto.ondewo.s2t.Decoding}
 */
proto.ondewo.s2t.TranscribeRequestConfig.prototype.getDecoding = function() {
  return /** @type {!proto.ondewo.s2t.Decoding} */ (jspb.Message.getFieldWithDefault(this, 2, 0));
};


/**
 * @param {!proto.ondewo.s2t.Decoding} value
 * @return {!proto.ondewo.s2t.TranscribeRequestConfig} returns this
 */
proto.ondewo.s2t.TranscribeRequestConfig.prototype.setDecoding = function(value) {
  return jspb.Message.setProto3EnumField(this, 2, value);
};


/**
 * optional string language_model_name = 3;
 * @return {string}
 */
proto.ondewo.s2t.TranscribeRequestConfig.prototype.getLanguageModelName = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 3, ""));
};


/**
 * @param {string} value
 * @return {!proto.ondewo.s2t.TranscribeRequestConfig} returns this
 */
proto.ondewo.s2t.TranscribeRequestConfig.prototype.setLanguageModelName = function(value) {
  return jspb.Message.setOneofField(this, 3, proto.ondewo.s2t.TranscribeRequestConfig.oneofGroups_[0], value);
};


/**
 * Clears the field making it undefined.
 * @return {!proto.ondewo.s2t.TranscribeRequestConfig} returns this
 */
proto.ondewo.s2t.TranscribeRequestConfig.prototype.clearLanguageModelName = function() {
  return jspb.Message.setOneofField(this, 3, proto.ondewo.s2t.TranscribeRequestConfig.oneofGroups_[0], undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.TranscribeRequestConfig.prototype.hasLanguageModelName = function() {
  return jspb.Message.getField(this, 3) != null;
};


/**
 * optional PostProcessingOptions post_processing = 4;
 * @return {?proto.ondewo.s2t.PostProcessingOptions}
 */
proto.ondewo.s2t.TranscribeRequestConfig.prototype.getPostProcessing = function() {
  return /** @type{?proto.ondewo.s2t.PostProcessingOptions} */ (
    jspb.Message.getWrapperField(this, proto.ondewo.s2t.PostProcessingOptions, 4));
};


/**
 * @param {?proto.ondewo.s2t.PostProcessingOptions|undefined} value
 * @return {!proto.ondewo.s2t.TranscribeRequestConfig} returns this
*/
proto.ondewo.s2t.TranscribeRequestConfig.prototype.setPostProcessing = function(value) {
  return jspb.Message.setOneofWrapperField(this, 4, proto.ondewo.s2t.TranscribeRequestConfig.oneofGroups_[1], value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.ondewo.s2t.TranscribeRequestConfig} returns this
 */
proto.ondewo.s2t.TranscribeRequestConfig.prototype.clearPostProcessing = function() {
  return this.setPostProcessing(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.TranscribeRequestConfig.prototype.hasPostProcessing = function() {
  return jspb.Message.getField(this, 4) != null;
};


/**
 * optional UtteranceDetectionOptions utterance_detection = 5;
 * @return {?proto.ondewo.s2t.UtteranceDetectionOptions}
 */
proto.ondewo.s2t.TranscribeRequestConfig.prototype.getUtteranceDetection = function() {
  return /** @type{?proto.ondewo.s2t.UtteranceDetectionOptions} */ (
    jspb.Message.getWrapperField(this, proto.ondewo.s2t.UtteranceDetectionOptions, 5));
};


/**
 * @param {?proto.ondewo.s2t.UtteranceDetectionOptions|undefined} value
 * @return {!proto.ondewo.s2t.TranscribeRequestConfig} returns this
*/
proto.ondewo.s2t.TranscribeRequestConfig.prototype.setUtteranceDetection = function(value) {
  return jspb.Message.setOneofWrapperField(this, 5, proto.ondewo.s2t.TranscribeRequestConfig.oneofGroups_[2], value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.ondewo.s2t.TranscribeRequestConfig} returns this
 */
proto.ondewo.s2t.TranscribeRequestConfig.prototype.clearUtteranceDetection = function() {
  return this.setUtteranceDetection(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.TranscribeRequestConfig.prototype.hasUtteranceDetection = function() {
  return jspb.Message.getField(this, 5) != null;
};


/**
 * optional Pyannote pyannote = 6;
 * @return {?proto.ondewo.s2t.Pyannote}
 */
proto.ondewo.s2t.TranscribeRequestConfig.prototype.getPyannote = function() {
  return /** @type{?proto.ondewo.s2t.Pyannote} */ (
    jspb.Message.getWrapperField(this, proto.ondewo.s2t.Pyannote, 6));
};


/**
 * @param {?proto.ondewo.s2t.Pyannote|undefined} value
 * @return {!proto.ondewo.s2t.TranscribeRequestConfig} returns this
*/
proto.ondewo.s2t.TranscribeRequestConfig.prototype.setPyannote = function(value) {
  return jspb.Message.setOneofWrapperField(this, 6, proto.ondewo.s2t.TranscribeRequestConfig.oneofGroups_[3], value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.ondewo.s2t.TranscribeRequestConfig} returns this
 */
proto.ondewo.s2t.TranscribeRequestConfig.prototype.clearPyannote = function() {
  return this.setPyannote(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.TranscribeRequestConfig.prototype.hasPyannote = function() {
  return jspb.Message.getField(this, 6) != null;
};


/**
 * optional Silero silero = 13;
 * @return {?proto.ondewo.s2t.Silero}
 */
proto.ondewo.s2t.TranscribeRequestConfig.prototype.getSilero = function() {
  return /** @type{?proto.ondewo.s2t.Silero} */ (
    jspb.Message.getWrapperField(this, proto.ondewo.s2t.Silero, 13));
};


/**
 * @param {?proto.ondewo.s2t.Silero|undefined} value
 * @return {!proto.ondewo.s2t.TranscribeRequestConfig} returns this
*/
proto.ondewo.s2t.TranscribeRequestConfig.prototype.setSilero = function(value) {
  return jspb.Message.setOneofWrapperField(this, 13, proto.ondewo.s2t.TranscribeRequestConfig.oneofGroups_[3], value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.ondewo.s2t.TranscribeRequestConfig} returns this
 */
proto.ondewo.s2t.TranscribeRequestConfig.prototype.clearSilero = function() {
  return this.setSilero(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.TranscribeRequestConfig.prototype.hasSilero = function() {
  return jspb.Message.getField(this, 13) != null;
};


/**
 * optional TranscriptionReturnOptions return_options = 8;
 * @return {?proto.ondewo.s2t.TranscriptionReturnOptions}
 */
proto.ondewo.s2t.TranscribeRequestConfig.prototype.getReturnOptions = function() {
  return /** @type{?proto.ondewo.s2t.TranscriptionReturnOptions} */ (
    jspb.Message.getWrapperField(this, proto.ondewo.s2t.TranscriptionReturnOptions, 8));
};


/**
 * @param {?proto.ondewo.s2t.TranscriptionReturnOptions|undefined} value
 * @return {!proto.ondewo.s2t.TranscribeRequestConfig} returns this
*/
proto.ondewo.s2t.TranscribeRequestConfig.prototype.setReturnOptions = function(value) {
  return jspb.Message.setOneofWrapperField(this, 8, proto.ondewo.s2t.TranscribeRequestConfig.oneofGroups_[4], value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.ondewo.s2t.TranscribeRequestConfig} returns this
 */
proto.ondewo.s2t.TranscribeRequestConfig.prototype.clearReturnOptions = function() {
  return this.setReturnOptions(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.TranscribeRequestConfig.prototype.hasReturnOptions = function() {
  return jspb.Message.getField(this, 8) != null;
};


/**
 * optional string language = 9;
 * @return {string}
 */
proto.ondewo.s2t.TranscribeRequestConfig.prototype.getLanguage = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 9, ""));
};


/**
 * @param {string} value
 * @return {!proto.ondewo.s2t.TranscribeRequestConfig} returns this
 */
proto.ondewo.s2t.TranscribeRequestConfig.prototype.setLanguage = function(value) {
  return jspb.Message.setField(this, 9, value);
};


/**
 * Clears the field making it undefined.
 * @return {!proto.ondewo.s2t.TranscribeRequestConfig} returns this
 */
proto.ondewo.s2t.TranscribeRequestConfig.prototype.clearLanguage = function() {
  return jspb.Message.setField(this, 9, undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.TranscribeRequestConfig.prototype.hasLanguage = function() {
  return jspb.Message.getField(this, 9) != null;
};


/**
 * optional string task = 10;
 * @return {string}
 */
proto.ondewo.s2t.TranscribeRequestConfig.prototype.getTask = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 10, ""));
};


/**
 * @param {string} value
 * @return {!proto.ondewo.s2t.TranscribeRequestConfig} returns this
 */
proto.ondewo.s2t.TranscribeRequestConfig.prototype.setTask = function(value) {
  return jspb.Message.setField(this, 10, value);
};


/**
 * Clears the field making it undefined.
 * @return {!proto.ondewo.s2t.TranscribeRequestConfig} returns this
 */
proto.ondewo.s2t.TranscribeRequestConfig.prototype.clearTask = function() {
  return jspb.Message.setField(this, 10, undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.TranscribeRequestConfig.prototype.hasTask = function() {
  return jspb.Message.getField(this, 10) != null;
};


/**
 * optional google.protobuf.Struct s2t_service_config = 11;
 * @return {?proto.google.protobuf.Struct}
 */
proto.ondewo.s2t.TranscribeRequestConfig.prototype.getS2tServiceConfig = function() {
  return /** @type{?proto.google.protobuf.Struct} */ (
    jspb.Message.getWrapperField(this, google_protobuf_struct_pb.Struct, 11));
};


/**
 * @param {?proto.google.protobuf.Struct|undefined} value
 * @return {!proto.ondewo.s2t.TranscribeRequestConfig} returns this
*/
proto.ondewo.s2t.TranscribeRequestConfig.prototype.setS2tServiceConfig = function(value) {
  return jspb.Message.setWrapperField(this, 11, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.ondewo.s2t.TranscribeRequestConfig} returns this
 */
proto.ondewo.s2t.TranscribeRequestConfig.prototype.clearS2tServiceConfig = function() {
  return this.setS2tServiceConfig(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.TranscribeRequestConfig.prototype.hasS2tServiceConfig = function() {
  return jspb.Message.getField(this, 11) != null;
};


/**
 * optional S2tCloudProviderConfig s2t_cloud_provider_config = 12;
 * @return {?proto.ondewo.s2t.S2tCloudProviderConfig}
 */
proto.ondewo.s2t.TranscribeRequestConfig.prototype.getS2tCloudProviderConfig = function() {
  return /** @type{?proto.ondewo.s2t.S2tCloudProviderConfig} */ (
    jspb.Message.getWrapperField(this, proto.ondewo.s2t.S2tCloudProviderConfig, 12));
};


/**
 * @param {?proto.ondewo.s2t.S2tCloudProviderConfig|undefined} value
 * @return {!proto.ondewo.s2t.TranscribeRequestConfig} returns this
*/
proto.ondewo.s2t.TranscribeRequestConfig.prototype.setS2tCloudProviderConfig = function(value) {
  return jspb.Message.setWrapperField(this, 12, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.ondewo.s2t.TranscribeRequestConfig} returns this
 */
proto.ondewo.s2t.TranscribeRequestConfig.prototype.clearS2tCloudProviderConfig = function() {
  return this.setS2tCloudProviderConfig(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.TranscribeRequestConfig.prototype.hasS2tCloudProviderConfig = function() {
  return jspb.Message.getField(this, 12) != null;
};


/**
 * optional int64 acoustic_model_lookahead = 20;
 * @return {number}
 */
proto.ondewo.s2t.TranscribeRequestConfig.prototype.getAcousticModelLookahead = function() {
  return /** @type {number} */ (jspb.Message.getFieldWithDefault(this, 20, 0));
};


/**
 * @param {number} value
 * @return {!proto.ondewo.s2t.TranscribeRequestConfig} returns this
 */
proto.ondewo.s2t.TranscribeRequestConfig.prototype.setAcousticModelLookahead = function(value) {
  return jspb.Message.setField(this, 20, value);
};


/**
 * Clears the field making it undefined.
 * @return {!proto.ondewo.s2t.TranscribeRequestConfig} returns this
 */
proto.ondewo.s2t.TranscribeRequestConfig.prototype.clearAcousticModelLookahead = function() {
  return jspb.Message.setField(this, 20, undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.TranscribeRequestConfig.prototype.hasAcousticModelLookahead = function() {
  return jspb.Message.getField(this, 20) != null;
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.ondewo.s2t.S2tCloudProviderConfig.prototype.toObject = function(opt_includeInstance) {
  return proto.ondewo.s2t.S2tCloudProviderConfig.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.ondewo.s2t.S2tCloudProviderConfig} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.S2tCloudProviderConfig.toObject = function(includeInstance, msg) {
  var f, obj = {
s2tCloudProviderConfigAmazon: (f = msg.getS2tCloudProviderConfigAmazon()) && proto.ondewo.s2t.S2tCloudProviderConfigAmazon.toObject(includeInstance, f),
s2tCloudProviderConfigDeepgram: (f = msg.getS2tCloudProviderConfigDeepgram()) && proto.ondewo.s2t.S2tCloudProviderConfigDeepgram.toObject(includeInstance, f),
s2tCloudProviderConfigGoogle: (f = msg.getS2tCloudProviderConfigGoogle()) && proto.ondewo.s2t.S2tCloudProviderConfigGoogle.toObject(includeInstance, f),
s2tCloudProviderConfigMicrosoft: (f = msg.getS2tCloudProviderConfigMicrosoft()) && proto.ondewo.s2t.S2tCloudProviderConfigMicrosoft.toObject(includeInstance, f)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.ondewo.s2t.S2tCloudProviderConfig}
 */
proto.ondewo.s2t.S2tCloudProviderConfig.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.ondewo.s2t.S2tCloudProviderConfig;
  return proto.ondewo.s2t.S2tCloudProviderConfig.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.ondewo.s2t.S2tCloudProviderConfig} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.ondewo.s2t.S2tCloudProviderConfig}
 */
proto.ondewo.s2t.S2tCloudProviderConfig.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new proto.ondewo.s2t.S2tCloudProviderConfigAmazon;
      reader.readMessage(value,proto.ondewo.s2t.S2tCloudProviderConfigAmazon.deserializeBinaryFromReader);
      msg.setS2tCloudProviderConfigAmazon(value);
      break;
    case 2:
      var value = new proto.ondewo.s2t.S2tCloudProviderConfigDeepgram;
      reader.readMessage(value,proto.ondewo.s2t.S2tCloudProviderConfigDeepgram.deserializeBinaryFromReader);
      msg.setS2tCloudProviderConfigDeepgram(value);
      break;
    case 3:
      var value = new proto.ondewo.s2t.S2tCloudProviderConfigGoogle;
      reader.readMessage(value,proto.ondewo.s2t.S2tCloudProviderConfigGoogle.deserializeBinaryFromReader);
      msg.setS2tCloudProviderConfigGoogle(value);
      break;
    case 4:
      var value = new proto.ondewo.s2t.S2tCloudProviderConfigMicrosoft;
      reader.readMessage(value,proto.ondewo.s2t.S2tCloudProviderConfigMicrosoft.deserializeBinaryFromReader);
      msg.setS2tCloudProviderConfigMicrosoft(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.ondewo.s2t.S2tCloudProviderConfig.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.ondewo.s2t.S2tCloudProviderConfig.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.ondewo.s2t.S2tCloudProviderConfig} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.S2tCloudProviderConfig.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getS2tCloudProviderConfigAmazon();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      proto.ondewo.s2t.S2tCloudProviderConfigAmazon.serializeBinaryToWriter
    );
  }
  f = message.getS2tCloudProviderConfigDeepgram();
  if (f != null) {
    writer.writeMessage(
      2,
      f,
      proto.ondewo.s2t.S2tCloudProviderConfigDeepgram.serializeBinaryToWriter
    );
  }
  f = message.getS2tCloudProviderConfigGoogle();
  if (f != null) {
    writer.writeMessage(
      3,
      f,
      proto.ondewo.s2t.S2tCloudProviderConfigGoogle.serializeBinaryToWriter
    );
  }
  f = message.getS2tCloudProviderConfigMicrosoft();
  if (f != null) {
    writer.writeMessage(
      4,
      f,
      proto.ondewo.s2t.S2tCloudProviderConfigMicrosoft.serializeBinaryToWriter
    );
  }
};


/**
 * optional S2tCloudProviderConfigAmazon s2t_cloud_provider_config_amazon = 1;
 * @return {?proto.ondewo.s2t.S2tCloudProviderConfigAmazon}
 */
proto.ondewo.s2t.S2tCloudProviderConfig.prototype.getS2tCloudProviderConfigAmazon = function() {
  return /** @type{?proto.ondewo.s2t.S2tCloudProviderConfigAmazon} */ (
    jspb.Message.getWrapperField(this, proto.ondewo.s2t.S2tCloudProviderConfigAmazon, 1));
};


/**
 * @param {?proto.ondewo.s2t.S2tCloudProviderConfigAmazon|undefined} value
 * @return {!proto.ondewo.s2t.S2tCloudProviderConfig} returns this
*/
proto.ondewo.s2t.S2tCloudProviderConfig.prototype.setS2tCloudProviderConfigAmazon = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.ondewo.s2t.S2tCloudProviderConfig} returns this
 */
proto.ondewo.s2t.S2tCloudProviderConfig.prototype.clearS2tCloudProviderConfigAmazon = function() {
  return this.setS2tCloudProviderConfigAmazon(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.S2tCloudProviderConfig.prototype.hasS2tCloudProviderConfigAmazon = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional S2tCloudProviderConfigDeepgram s2t_cloud_provider_config_deepgram = 2;
 * @return {?proto.ondewo.s2t.S2tCloudProviderConfigDeepgram}
 */
proto.ondewo.s2t.S2tCloudProviderConfig.prototype.getS2tCloudProviderConfigDeepgram = function() {
  return /** @type{?proto.ondewo.s2t.S2tCloudProviderConfigDeepgram} */ (
    jspb.Message.getWrapperField(this, proto.ondewo.s2t.S2tCloudProviderConfigDeepgram, 2));
};


/**
 * @param {?proto.ondewo.s2t.S2tCloudProviderConfigDeepgram|undefined} value
 * @return {!proto.ondewo.s2t.S2tCloudProviderConfig} returns this
*/
proto.ondewo.s2t.S2tCloudProviderConfig.prototype.setS2tCloudProviderConfigDeepgram = function(value) {
  return jspb.Message.setWrapperField(this, 2, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.ondewo.s2t.S2tCloudProviderConfig} returns this
 */
proto.ondewo.s2t.S2tCloudProviderConfig.prototype.clearS2tCloudProviderConfigDeepgram = function() {
  return this.setS2tCloudProviderConfigDeepgram(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.S2tCloudProviderConfig.prototype.hasS2tCloudProviderConfigDeepgram = function() {
  return jspb.Message.getField(this, 2) != null;
};


/**
 * optional S2tCloudProviderConfigGoogle s2t_cloud_provider_config_google = 3;
 * @return {?proto.ondewo.s2t.S2tCloudProviderConfigGoogle}
 */
proto.ondewo.s2t.S2tCloudProviderConfig.prototype.getS2tCloudProviderConfigGoogle = function() {
  return /** @type{?proto.ondewo.s2t.S2tCloudProviderConfigGoogle} */ (
    jspb.Message.getWrapperField(this, proto.ondewo.s2t.S2tCloudProviderConfigGoogle, 3));
};


/**
 * @param {?proto.ondewo.s2t.S2tCloudProviderConfigGoogle|undefined} value
 * @return {!proto.ondewo.s2t.S2tCloudProviderConfig} returns this
*/
proto.ondewo.s2t.S2tCloudProviderConfig.prototype.setS2tCloudProviderConfigGoogle = function(value) {
  return jspb.Message.setWrapperField(this, 3, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.ondewo.s2t.S2tCloudProviderConfig} returns this
 */
proto.ondewo.s2t.S2tCloudProviderConfig.prototype.clearS2tCloudProviderConfigGoogle = function() {
  return this.setS2tCloudProviderConfigGoogle(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.S2tCloudProviderConfig.prototype.hasS2tCloudProviderConfigGoogle = function() {
  return jspb.Message.getField(this, 3) != null;
};


/**
 * optional S2tCloudProviderConfigMicrosoft s2t_cloud_provider_config_microsoft = 4;
 * @return {?proto.ondewo.s2t.S2tCloudProviderConfigMicrosoft}
 */
proto.ondewo.s2t.S2tCloudProviderConfig.prototype.getS2tCloudProviderConfigMicrosoft = function() {
  return /** @type{?proto.ondewo.s2t.S2tCloudProviderConfigMicrosoft} */ (
    jspb.Message.getWrapperField(this, proto.ondewo.s2t.S2tCloudProviderConfigMicrosoft, 4));
};


/**
 * @param {?proto.ondewo.s2t.S2tCloudProviderConfigMicrosoft|undefined} value
 * @return {!proto.ondewo.s2t.S2tCloudProviderConfig} returns this
*/
proto.ondewo.s2t.S2tCloudProviderConfig.prototype.setS2tCloudProviderConfigMicrosoft = function(value) {
  return jspb.Message.setWrapperField(this, 4, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.ondewo.s2t.S2tCloudProviderConfig} returns this
 */
proto.ondewo.s2t.S2tCloudProviderConfig.prototype.clearS2tCloudProviderConfigMicrosoft = function() {
  return this.setS2tCloudProviderConfigMicrosoft(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.S2tCloudProviderConfig.prototype.hasS2tCloudProviderConfigMicrosoft = function() {
  return jspb.Message.getField(this, 4) != null;
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.ondewo.s2t.S2tCloudProviderConfigAmazon.prototype.toObject = function(opt_includeInstance) {
  return proto.ondewo.s2t.S2tCloudProviderConfigAmazon.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.ondewo.s2t.S2tCloudProviderConfigAmazon} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.S2tCloudProviderConfigAmazon.toObject = function(includeInstance, msg) {
  var f, obj = {
enablePartialResultsStabilization: (f = jspb.Message.getBooleanField(msg, 1)) == null ? undefined : f,
partialResultsStability: (f = jspb.Message.getField(msg, 2)) == null ? undefined : f,
languageModelName: (f = jspb.Message.getField(msg, 3)) == null ? undefined : f,
vocabularyName: (f = jspb.Message.getField(msg, 4)) == null ? undefined : f
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.ondewo.s2t.S2tCloudProviderConfigAmazon}
 */
proto.ondewo.s2t.S2tCloudProviderConfigAmazon.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.ondewo.s2t.S2tCloudProviderConfigAmazon;
  return proto.ondewo.s2t.S2tCloudProviderConfigAmazon.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.ondewo.s2t.S2tCloudProviderConfigAmazon} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.ondewo.s2t.S2tCloudProviderConfigAmazon}
 */
proto.ondewo.s2t.S2tCloudProviderConfigAmazon.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {boolean} */ (reader.readBool());
      msg.setEnablePartialResultsStabilization(value);
      break;
    case 2:
      var value = /** @type {string} */ (reader.readString());
      msg.setPartialResultsStability(value);
      break;
    case 3:
      var value = /** @type {string} */ (reader.readString());
      msg.setLanguageModelName(value);
      break;
    case 4:
      var value = /** @type {string} */ (reader.readString());
      msg.setVocabularyName(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.ondewo.s2t.S2tCloudProviderConfigAmazon.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.ondewo.s2t.S2tCloudProviderConfigAmazon.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.ondewo.s2t.S2tCloudProviderConfigAmazon} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.S2tCloudProviderConfigAmazon.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = /** @type {boolean} */ (jspb.Message.getField(message, 1));
  if (f != null) {
    writer.writeBool(
      1,
      f
    );
  }
  f = /** @type {string} */ (jspb.Message.getField(message, 2));
  if (f != null) {
    writer.writeString(
      2,
      f
    );
  }
  f = /** @type {string} */ (jspb.Message.getField(message, 3));
  if (f != null) {
    writer.writeString(
      3,
      f
    );
  }
  f = /** @type {string} */ (jspb.Message.getField(message, 4));
  if (f != null) {
    writer.writeString(
      4,
      f
    );
  }
};


/**
 * optional bool enable_partial_results_stabilization = 1;
 * @return {boolean}
 */
proto.ondewo.s2t.S2tCloudProviderConfigAmazon.prototype.getEnablePartialResultsStabilization = function() {
  return /** @type {boolean} */ (jspb.Message.getBooleanFieldWithDefault(this, 1, false));
};


/**
 * @param {boolean} value
 * @return {!proto.ondewo.s2t.S2tCloudProviderConfigAmazon} returns this
 */
proto.ondewo.s2t.S2tCloudProviderConfigAmazon.prototype.setEnablePartialResultsStabilization = function(value) {
  return jspb.Message.setField(this, 1, value);
};


/**
 * Clears the field making it undefined.
 * @return {!proto.ondewo.s2t.S2tCloudProviderConfigAmazon} returns this
 */
proto.ondewo.s2t.S2tCloudProviderConfigAmazon.prototype.clearEnablePartialResultsStabilization = function() {
  return jspb.Message.setField(this, 1, undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.S2tCloudProviderConfigAmazon.prototype.hasEnablePartialResultsStabilization = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional string partial_results_stability = 2;
 * @return {string}
 */
proto.ondewo.s2t.S2tCloudProviderConfigAmazon.prototype.getPartialResultsStability = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 2, ""));
};


/**
 * @param {string} value
 * @return {!proto.ondewo.s2t.S2tCloudProviderConfigAmazon} returns this
 */
proto.ondewo.s2t.S2tCloudProviderConfigAmazon.prototype.setPartialResultsStability = function(value) {
  return jspb.Message.setField(this, 2, value);
};


/**
 * Clears the field making it undefined.
 * @return {!proto.ondewo.s2t.S2tCloudProviderConfigAmazon} returns this
 */
proto.ondewo.s2t.S2tCloudProviderConfigAmazon.prototype.clearPartialResultsStability = function() {
  return jspb.Message.setField(this, 2, undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.S2tCloudProviderConfigAmazon.prototype.hasPartialResultsStability = function() {
  return jspb.Message.getField(this, 2) != null;
};


/**
 * optional string language_model_name = 3;
 * @return {string}
 */
proto.ondewo.s2t.S2tCloudProviderConfigAmazon.prototype.getLanguageModelName = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 3, ""));
};


/**
 * @param {string} value
 * @return {!proto.ondewo.s2t.S2tCloudProviderConfigAmazon} returns this
 */
proto.ondewo.s2t.S2tCloudProviderConfigAmazon.prototype.setLanguageModelName = function(value) {
  return jspb.Message.setField(this, 3, value);
};


/**
 * Clears the field making it undefined.
 * @return {!proto.ondewo.s2t.S2tCloudProviderConfigAmazon} returns this
 */
proto.ondewo.s2t.S2tCloudProviderConfigAmazon.prototype.clearLanguageModelName = function() {
  return jspb.Message.setField(this, 3, undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.S2tCloudProviderConfigAmazon.prototype.hasLanguageModelName = function() {
  return jspb.Message.getField(this, 3) != null;
};


/**
 * optional string vocabulary_name = 4;
 * @return {string}
 */
proto.ondewo.s2t.S2tCloudProviderConfigAmazon.prototype.getVocabularyName = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 4, ""));
};


/**
 * @param {string} value
 * @return {!proto.ondewo.s2t.S2tCloudProviderConfigAmazon} returns this
 */
proto.ondewo.s2t.S2tCloudProviderConfigAmazon.prototype.setVocabularyName = function(value) {
  return jspb.Message.setField(this, 4, value);
};


/**
 * Clears the field making it undefined.
 * @return {!proto.ondewo.s2t.S2tCloudProviderConfigAmazon} returns this
 */
proto.ondewo.s2t.S2tCloudProviderConfigAmazon.prototype.clearVocabularyName = function() {
  return jspb.Message.setField(this, 4, undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.S2tCloudProviderConfigAmazon.prototype.hasVocabularyName = function() {
  return jspb.Message.getField(this, 4) != null;
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.ondewo.s2t.S2tCloudProviderConfigDeepgram.prototype.toObject = function(opt_includeInstance) {
  return proto.ondewo.s2t.S2tCloudProviderConfigDeepgram.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.ondewo.s2t.S2tCloudProviderConfigDeepgram} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.S2tCloudProviderConfigDeepgram.toObject = function(includeInstance, msg) {
  var f, obj = {
punctuate: (f = jspb.Message.getBooleanField(msg, 1)) == null ? undefined : f,
smartFormat: (f = jspb.Message.getBooleanField(msg, 2)) == null ? undefined : f,
numerals: (f = jspb.Message.getBooleanField(msg, 3)) == null ? undefined : f,
measurements: (f = jspb.Message.getBooleanField(msg, 4)) == null ? undefined : f,
dictation: (f = jspb.Message.getBooleanField(msg, 5)) == null ? undefined : f
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.ondewo.s2t.S2tCloudProviderConfigDeepgram}
 */
proto.ondewo.s2t.S2tCloudProviderConfigDeepgram.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.ondewo.s2t.S2tCloudProviderConfigDeepgram;
  return proto.ondewo.s2t.S2tCloudProviderConfigDeepgram.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.ondewo.s2t.S2tCloudProviderConfigDeepgram} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.ondewo.s2t.S2tCloudProviderConfigDeepgram}
 */
proto.ondewo.s2t.S2tCloudProviderConfigDeepgram.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {boolean} */ (reader.readBool());
      msg.setPunctuate(value);
      break;
    case 2:
      var value = /** @type {boolean} */ (reader.readBool());
      msg.setSmartFormat(value);
      break;
    case 3:
      var value = /** @type {boolean} */ (reader.readBool());
      msg.setNumerals(value);
      break;
    case 4:
      var value = /** @type {boolean} */ (reader.readBool());
      msg.setMeasurements(value);
      break;
    case 5:
      var value = /** @type {boolean} */ (reader.readBool());
      msg.setDictation(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.ondewo.s2t.S2tCloudProviderConfigDeepgram.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.ondewo.s2t.S2tCloudProviderConfigDeepgram.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.ondewo.s2t.S2tCloudProviderConfigDeepgram} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.S2tCloudProviderConfigDeepgram.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = /** @type {boolean} */ (jspb.Message.getField(message, 1));
  if (f != null) {
    writer.writeBool(
      1,
      f
    );
  }
  f = /** @type {boolean} */ (jspb.Message.getField(message, 2));
  if (f != null) {
    writer.writeBool(
      2,
      f
    );
  }
  f = /** @type {boolean} */ (jspb.Message.getField(message, 3));
  if (f != null) {
    writer.writeBool(
      3,
      f
    );
  }
  f = /** @type {boolean} */ (jspb.Message.getField(message, 4));
  if (f != null) {
    writer.writeBool(
      4,
      f
    );
  }
  f = /** @type {boolean} */ (jspb.Message.getField(message, 5));
  if (f != null) {
    writer.writeBool(
      5,
      f
    );
  }
};


/**
 * optional bool punctuate = 1;
 * @return {boolean}
 */
proto.ondewo.s2t.S2tCloudProviderConfigDeepgram.prototype.getPunctuate = function() {
  return /** @type {boolean} */ (jspb.Message.getBooleanFieldWithDefault(this, 1, false));
};


/**
 * @param {boolean} value
 * @return {!proto.ondewo.s2t.S2tCloudProviderConfigDeepgram} returns this
 */
proto.ondewo.s2t.S2tCloudProviderConfigDeepgram.prototype.setPunctuate = function(value) {
  return jspb.Message.setField(this, 1, value);
};


/**
 * Clears the field making it undefined.
 * @return {!proto.ondewo.s2t.S2tCloudProviderConfigDeepgram} returns this
 */
proto.ondewo.s2t.S2tCloudProviderConfigDeepgram.prototype.clearPunctuate = function() {
  return jspb.Message.setField(this, 1, undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.S2tCloudProviderConfigDeepgram.prototype.hasPunctuate = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional bool smart_format = 2;
 * @return {boolean}
 */
proto.ondewo.s2t.S2tCloudProviderConfigDeepgram.prototype.getSmartFormat = function() {
  return /** @type {boolean} */ (jspb.Message.getBooleanFieldWithDefault(this, 2, false));
};


/**
 * @param {boolean} value
 * @return {!proto.ondewo.s2t.S2tCloudProviderConfigDeepgram} returns this
 */
proto.ondewo.s2t.S2tCloudProviderConfigDeepgram.prototype.setSmartFormat = function(value) {
  return jspb.Message.setField(this, 2, value);
};


/**
 * Clears the field making it undefined.
 * @return {!proto.ondewo.s2t.S2tCloudProviderConfigDeepgram} returns this
 */
proto.ondewo.s2t.S2tCloudProviderConfigDeepgram.prototype.clearSmartFormat = function() {
  return jspb.Message.setField(this, 2, undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.S2tCloudProviderConfigDeepgram.prototype.hasSmartFormat = function() {
  return jspb.Message.getField(this, 2) != null;
};


/**
 * optional bool numerals = 3;
 * @return {boolean}
 */
proto.ondewo.s2t.S2tCloudProviderConfigDeepgram.prototype.getNumerals = function() {
  return /** @type {boolean} */ (jspb.Message.getBooleanFieldWithDefault(this, 3, false));
};


/**
 * @param {boolean} value
 * @return {!proto.ondewo.s2t.S2tCloudProviderConfigDeepgram} returns this
 */
proto.ondewo.s2t.S2tCloudProviderConfigDeepgram.prototype.setNumerals = function(value) {
  return jspb.Message.setField(this, 3, value);
};


/**
 * Clears the field making it undefined.
 * @return {!proto.ondewo.s2t.S2tCloudProviderConfigDeepgram} returns this
 */
proto.ondewo.s2t.S2tCloudProviderConfigDeepgram.prototype.clearNumerals = function() {
  return jspb.Message.setField(this, 3, undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.S2tCloudProviderConfigDeepgram.prototype.hasNumerals = function() {
  return jspb.Message.getField(this, 3) != null;
};


/**
 * optional bool measurements = 4;
 * @return {boolean}
 */
proto.ondewo.s2t.S2tCloudProviderConfigDeepgram.prototype.getMeasurements = function() {
  return /** @type {boolean} */ (jspb.Message.getBooleanFieldWithDefault(this, 4, false));
};


/**
 * @param {boolean} value
 * @return {!proto.ondewo.s2t.S2tCloudProviderConfigDeepgram} returns this
 */
proto.ondewo.s2t.S2tCloudProviderConfigDeepgram.prototype.setMeasurements = function(value) {
  return jspb.Message.setField(this, 4, value);
};


/**
 * Clears the field making it undefined.
 * @return {!proto.ondewo.s2t.S2tCloudProviderConfigDeepgram} returns this
 */
proto.ondewo.s2t.S2tCloudProviderConfigDeepgram.prototype.clearMeasurements = function() {
  return jspb.Message.setField(this, 4, undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.S2tCloudProviderConfigDeepgram.prototype.hasMeasurements = function() {
  return jspb.Message.getField(this, 4) != null;
};


/**
 * optional bool dictation = 5;
 * @return {boolean}
 */
proto.ondewo.s2t.S2tCloudProviderConfigDeepgram.prototype.getDictation = function() {
  return /** @type {boolean} */ (jspb.Message.getBooleanFieldWithDefault(this, 5, false));
};


/**
 * @param {boolean} value
 * @return {!proto.ondewo.s2t.S2tCloudProviderConfigDeepgram} returns this
 */
proto.ondewo.s2t.S2tCloudProviderConfigDeepgram.prototype.setDictation = function(value) {
  return jspb.Message.setField(this, 5, value);
};


/**
 * Clears the field making it undefined.
 * @return {!proto.ondewo.s2t.S2tCloudProviderConfigDeepgram} returns this
 */
proto.ondewo.s2t.S2tCloudProviderConfigDeepgram.prototype.clearDictation = function() {
  return jspb.Message.setField(this, 5, undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.S2tCloudProviderConfigDeepgram.prototype.hasDictation = function() {
  return jspb.Message.getField(this, 5) != null;
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.ondewo.s2t.S2tCloudProviderConfigGoogle.prototype.toObject = function(opt_includeInstance) {
  return proto.ondewo.s2t.S2tCloudProviderConfigGoogle.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.ondewo.s2t.S2tCloudProviderConfigGoogle} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.S2tCloudProviderConfigGoogle.toObject = function(includeInstance, msg) {
  var f, obj = {
enableAutomaticPunctuation: (f = jspb.Message.getBooleanField(msg, 1)) == null ? undefined : f,
enableWordTimeOffsets: (f = jspb.Message.getBooleanField(msg, 2)) == null ? undefined : f,
enableWordConfidence: (f = jspb.Message.getBooleanField(msg, 3)) == null ? undefined : f,
transcriptNormalization: (f = jspb.Message.getBooleanField(msg, 4)) == null ? undefined : f,
maxAlternatives: (f = jspb.Message.getField(msg, 5)) == null ? undefined : f
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.ondewo.s2t.S2tCloudProviderConfigGoogle}
 */
proto.ondewo.s2t.S2tCloudProviderConfigGoogle.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.ondewo.s2t.S2tCloudProviderConfigGoogle;
  return proto.ondewo.s2t.S2tCloudProviderConfigGoogle.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.ondewo.s2t.S2tCloudProviderConfigGoogle} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.ondewo.s2t.S2tCloudProviderConfigGoogle}
 */
proto.ondewo.s2t.S2tCloudProviderConfigGoogle.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {boolean} */ (reader.readBool());
      msg.setEnableAutomaticPunctuation(value);
      break;
    case 2:
      var value = /** @type {boolean} */ (reader.readBool());
      msg.setEnableWordTimeOffsets(value);
      break;
    case 3:
      var value = /** @type {boolean} */ (reader.readBool());
      msg.setEnableWordConfidence(value);
      break;
    case 4:
      var value = /** @type {boolean} */ (reader.readBool());
      msg.setTranscriptNormalization(value);
      break;
    case 5:
      var value = /** @type {number} */ (reader.readInt32());
      msg.setMaxAlternatives(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.ondewo.s2t.S2tCloudProviderConfigGoogle.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.ondewo.s2t.S2tCloudProviderConfigGoogle.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.ondewo.s2t.S2tCloudProviderConfigGoogle} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.S2tCloudProviderConfigGoogle.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = /** @type {boolean} */ (jspb.Message.getField(message, 1));
  if (f != null) {
    writer.writeBool(
      1,
      f
    );
  }
  f = /** @type {boolean} */ (jspb.Message.getField(message, 2));
  if (f != null) {
    writer.writeBool(
      2,
      f
    );
  }
  f = /** @type {boolean} */ (jspb.Message.getField(message, 3));
  if (f != null) {
    writer.writeBool(
      3,
      f
    );
  }
  f = /** @type {boolean} */ (jspb.Message.getField(message, 4));
  if (f != null) {
    writer.writeBool(
      4,
      f
    );
  }
  f = /** @type {number} */ (jspb.Message.getField(message, 5));
  if (f != null) {
    writer.writeInt32(
      5,
      f
    );
  }
};


/**
 * optional bool enable_automatic_punctuation = 1;
 * @return {boolean}
 */
proto.ondewo.s2t.S2tCloudProviderConfigGoogle.prototype.getEnableAutomaticPunctuation = function() {
  return /** @type {boolean} */ (jspb.Message.getBooleanFieldWithDefault(this, 1, false));
};


/**
 * @param {boolean} value
 * @return {!proto.ondewo.s2t.S2tCloudProviderConfigGoogle} returns this
 */
proto.ondewo.s2t.S2tCloudProviderConfigGoogle.prototype.setEnableAutomaticPunctuation = function(value) {
  return jspb.Message.setField(this, 1, value);
};


/**
 * Clears the field making it undefined.
 * @return {!proto.ondewo.s2t.S2tCloudProviderConfigGoogle} returns this
 */
proto.ondewo.s2t.S2tCloudProviderConfigGoogle.prototype.clearEnableAutomaticPunctuation = function() {
  return jspb.Message.setField(this, 1, undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.S2tCloudProviderConfigGoogle.prototype.hasEnableAutomaticPunctuation = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional bool enable_word_time_offsets = 2;
 * @return {boolean}
 */
proto.ondewo.s2t.S2tCloudProviderConfigGoogle.prototype.getEnableWordTimeOffsets = function() {
  return /** @type {boolean} */ (jspb.Message.getBooleanFieldWithDefault(this, 2, false));
};


/**
 * @param {boolean} value
 * @return {!proto.ondewo.s2t.S2tCloudProviderConfigGoogle} returns this
 */
proto.ondewo.s2t.S2tCloudProviderConfigGoogle.prototype.setEnableWordTimeOffsets = function(value) {
  return jspb.Message.setField(this, 2, value);
};


/**
 * Clears the field making it undefined.
 * @return {!proto.ondewo.s2t.S2tCloudProviderConfigGoogle} returns this
 */
proto.ondewo.s2t.S2tCloudProviderConfigGoogle.prototype.clearEnableWordTimeOffsets = function() {
  return jspb.Message.setField(this, 2, undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.S2tCloudProviderConfigGoogle.prototype.hasEnableWordTimeOffsets = function() {
  return jspb.Message.getField(this, 2) != null;
};


/**
 * optional bool enable_word_confidence = 3;
 * @return {boolean}
 */
proto.ondewo.s2t.S2tCloudProviderConfigGoogle.prototype.getEnableWordConfidence = function() {
  return /** @type {boolean} */ (jspb.Message.getBooleanFieldWithDefault(this, 3, false));
};


/**
 * @param {boolean} value
 * @return {!proto.ondewo.s2t.S2tCloudProviderConfigGoogle} returns this
 */
proto.ondewo.s2t.S2tCloudProviderConfigGoogle.prototype.setEnableWordConfidence = function(value) {
  return jspb.Message.setField(this, 3, value);
};


/**
 * Clears the field making it undefined.
 * @return {!proto.ondewo.s2t.S2tCloudProviderConfigGoogle} returns this
 */
proto.ondewo.s2t.S2tCloudProviderConfigGoogle.prototype.clearEnableWordConfidence = function() {
  return jspb.Message.setField(this, 3, undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.S2tCloudProviderConfigGoogle.prototype.hasEnableWordConfidence = function() {
  return jspb.Message.getField(this, 3) != null;
};


/**
 * optional bool transcript_normalization = 4;
 * @return {boolean}
 */
proto.ondewo.s2t.S2tCloudProviderConfigGoogle.prototype.getTranscriptNormalization = function() {
  return /** @type {boolean} */ (jspb.Message.getBooleanFieldWithDefault(this, 4, false));
};


/**
 * @param {boolean} value
 * @return {!proto.ondewo.s2t.S2tCloudProviderConfigGoogle} returns this
 */
proto.ondewo.s2t.S2tCloudProviderConfigGoogle.prototype.setTranscriptNormalization = function(value) {
  return jspb.Message.setField(this, 4, value);
};


/**
 * Clears the field making it undefined.
 * @return {!proto.ondewo.s2t.S2tCloudProviderConfigGoogle} returns this
 */
proto.ondewo.s2t.S2tCloudProviderConfigGoogle.prototype.clearTranscriptNormalization = function() {
  return jspb.Message.setField(this, 4, undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.S2tCloudProviderConfigGoogle.prototype.hasTranscriptNormalization = function() {
  return jspb.Message.getField(this, 4) != null;
};


/**
 * optional int32 max_alternatives = 5;
 * @return {number}
 */
proto.ondewo.s2t.S2tCloudProviderConfigGoogle.prototype.getMaxAlternatives = function() {
  return /** @type {number} */ (jspb.Message.getFieldWithDefault(this, 5, 0));
};


/**
 * @param {number} value
 * @return {!proto.ondewo.s2t.S2tCloudProviderConfigGoogle} returns this
 */
proto.ondewo.s2t.S2tCloudProviderConfigGoogle.prototype.setMaxAlternatives = function(value) {
  return jspb.Message.setField(this, 5, value);
};


/**
 * Clears the field making it undefined.
 * @return {!proto.ondewo.s2t.S2tCloudProviderConfigGoogle} returns this
 */
proto.ondewo.s2t.S2tCloudProviderConfigGoogle.prototype.clearMaxAlternatives = function() {
  return jspb.Message.setField(this, 5, undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.S2tCloudProviderConfigGoogle.prototype.hasMaxAlternatives = function() {
  return jspb.Message.getField(this, 5) != null;
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.ondewo.s2t.S2tCloudProviderConfigMicrosoft.prototype.toObject = function(opt_includeInstance) {
  return proto.ondewo.s2t.S2tCloudProviderConfigMicrosoft.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.ondewo.s2t.S2tCloudProviderConfigMicrosoft} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.S2tCloudProviderConfigMicrosoft.toObject = function(includeInstance, msg) {
  var f, obj = {
useFastTranscriptionApi: (f = jspb.Message.getBooleanField(msg, 1)) == null ? undefined : f,
useDetailedOutputFormat: (f = jspb.Message.getBooleanField(msg, 2)) == null ? undefined : f
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.ondewo.s2t.S2tCloudProviderConfigMicrosoft}
 */
proto.ondewo.s2t.S2tCloudProviderConfigMicrosoft.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.ondewo.s2t.S2tCloudProviderConfigMicrosoft;
  return proto.ondewo.s2t.S2tCloudProviderConfigMicrosoft.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.ondewo.s2t.S2tCloudProviderConfigMicrosoft} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.ondewo.s2t.S2tCloudProviderConfigMicrosoft}
 */
proto.ondewo.s2t.S2tCloudProviderConfigMicrosoft.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {boolean} */ (reader.readBool());
      msg.setUseFastTranscriptionApi(value);
      break;
    case 2:
      var value = /** @type {boolean} */ (reader.readBool());
      msg.setUseDetailedOutputFormat(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.ondewo.s2t.S2tCloudProviderConfigMicrosoft.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.ondewo.s2t.S2tCloudProviderConfigMicrosoft.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.ondewo.s2t.S2tCloudProviderConfigMicrosoft} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.S2tCloudProviderConfigMicrosoft.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = /** @type {boolean} */ (jspb.Message.getField(message, 1));
  if (f != null) {
    writer.writeBool(
      1,
      f
    );
  }
  f = /** @type {boolean} */ (jspb.Message.getField(message, 2));
  if (f != null) {
    writer.writeBool(
      2,
      f
    );
  }
};


/**
 * optional bool use_fast_transcription_api = 1;
 * @return {boolean}
 */
proto.ondewo.s2t.S2tCloudProviderConfigMicrosoft.prototype.getUseFastTranscriptionApi = function() {
  return /** @type {boolean} */ (jspb.Message.getBooleanFieldWithDefault(this, 1, false));
};


/**
 * @param {boolean} value
 * @return {!proto.ondewo.s2t.S2tCloudProviderConfigMicrosoft} returns this
 */
proto.ondewo.s2t.S2tCloudProviderConfigMicrosoft.prototype.setUseFastTranscriptionApi = function(value) {
  return jspb.Message.setField(this, 1, value);
};


/**
 * Clears the field making it undefined.
 * @return {!proto.ondewo.s2t.S2tCloudProviderConfigMicrosoft} returns this
 */
proto.ondewo.s2t.S2tCloudProviderConfigMicrosoft.prototype.clearUseFastTranscriptionApi = function() {
  return jspb.Message.setField(this, 1, undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.S2tCloudProviderConfigMicrosoft.prototype.hasUseFastTranscriptionApi = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional bool use_detailed_output_format = 2;
 * @return {boolean}
 */
proto.ondewo.s2t.S2tCloudProviderConfigMicrosoft.prototype.getUseDetailedOutputFormat = function() {
  return /** @type {boolean} */ (jspb.Message.getBooleanFieldWithDefault(this, 2, false));
};


/**
 * @param {boolean} value
 * @return {!proto.ondewo.s2t.S2tCloudProviderConfigMicrosoft} returns this
 */
proto.ondewo.s2t.S2tCloudProviderConfigMicrosoft.prototype.setUseDetailedOutputFormat = function(value) {
  return jspb.Message.setField(this, 2, value);
};


/**
 * Clears the field making it undefined.
 * @return {!proto.ondewo.s2t.S2tCloudProviderConfigMicrosoft} returns this
 */
proto.ondewo.s2t.S2tCloudProviderConfigMicrosoft.prototype.clearUseDetailedOutputFormat = function() {
  return jspb.Message.setField(this, 2, undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.S2tCloudProviderConfigMicrosoft.prototype.hasUseDetailedOutputFormat = function() {
  return jspb.Message.getField(this, 2) != null;
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.ondewo.s2t.TranscriptionReturnOptions.prototype.toObject = function(opt_includeInstance) {
  return proto.ondewo.s2t.TranscriptionReturnOptions.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.ondewo.s2t.TranscriptionReturnOptions} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.TranscriptionReturnOptions.toObject = function(includeInstance, msg) {
  var f, obj = {
returnStartOfSpeech: jspb.Message.getBooleanFieldWithDefault(msg, 1, false),
returnAudio: jspb.Message.getBooleanFieldWithDefault(msg, 2, false),
returnConfidenceScore: jspb.Message.getBooleanFieldWithDefault(msg, 3, false),
returnAlternativeTranscriptions: jspb.Message.getBooleanFieldWithDefault(msg, 4, false),
returnAlternativeTranscriptionsNr: jspb.Message.getFieldWithDefault(msg, 5, 0),
returnAlternativeWords: jspb.Message.getBooleanFieldWithDefault(msg, 6, false),
returnAlternativeWordsNr: jspb.Message.getFieldWithDefault(msg, 7, 0),
returnWordTiming: jspb.Message.getBooleanFieldWithDefault(msg, 8, false),
returnEndOfSpeechCandidate: jspb.Message.getBooleanFieldWithDefault(msg, 9, false),
returnTurnDecisions: jspb.Message.getBooleanFieldWithDefault(msg, 10, false),
returnProcessingMetrics: jspb.Message.getBooleanFieldWithDefault(msg, 11, false)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.ondewo.s2t.TranscriptionReturnOptions}
 */
proto.ondewo.s2t.TranscriptionReturnOptions.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.ondewo.s2t.TranscriptionReturnOptions;
  return proto.ondewo.s2t.TranscriptionReturnOptions.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.ondewo.s2t.TranscriptionReturnOptions} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.ondewo.s2t.TranscriptionReturnOptions}
 */
proto.ondewo.s2t.TranscriptionReturnOptions.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {boolean} */ (reader.readBool());
      msg.setReturnStartOfSpeech(value);
      break;
    case 2:
      var value = /** @type {boolean} */ (reader.readBool());
      msg.setReturnAudio(value);
      break;
    case 3:
      var value = /** @type {boolean} */ (reader.readBool());
      msg.setReturnConfidenceScore(value);
      break;
    case 4:
      var value = /** @type {boolean} */ (reader.readBool());
      msg.setReturnAlternativeTranscriptions(value);
      break;
    case 5:
      var value = /** @type {number} */ (reader.readInt32());
      msg.setReturnAlternativeTranscriptionsNr(value);
      break;
    case 6:
      var value = /** @type {boolean} */ (reader.readBool());
      msg.setReturnAlternativeWords(value);
      break;
    case 7:
      var value = /** @type {number} */ (reader.readInt32());
      msg.setReturnAlternativeWordsNr(value);
      break;
    case 8:
      var value = /** @type {boolean} */ (reader.readBool());
      msg.setReturnWordTiming(value);
      break;
    case 9:
      var value = /** @type {boolean} */ (reader.readBool());
      msg.setReturnEndOfSpeechCandidate(value);
      break;
    case 10:
      var value = /** @type {boolean} */ (reader.readBool());
      msg.setReturnTurnDecisions(value);
      break;
    case 11:
      var value = /** @type {boolean} */ (reader.readBool());
      msg.setReturnProcessingMetrics(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.ondewo.s2t.TranscriptionReturnOptions.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.ondewo.s2t.TranscriptionReturnOptions.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.ondewo.s2t.TranscriptionReturnOptions} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.TranscriptionReturnOptions.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getReturnStartOfSpeech();
  if (f) {
    writer.writeBool(
      1,
      f
    );
  }
  f = message.getReturnAudio();
  if (f) {
    writer.writeBool(
      2,
      f
    );
  }
  f = message.getReturnConfidenceScore();
  if (f) {
    writer.writeBool(
      3,
      f
    );
  }
  f = message.getReturnAlternativeTranscriptions();
  if (f) {
    writer.writeBool(
      4,
      f
    );
  }
  f = message.getReturnAlternativeTranscriptionsNr();
  if (f !== 0) {
    writer.writeInt32(
      5,
      f
    );
  }
  f = message.getReturnAlternativeWords();
  if (f) {
    writer.writeBool(
      6,
      f
    );
  }
  f = message.getReturnAlternativeWordsNr();
  if (f !== 0) {
    writer.writeInt32(
      7,
      f
    );
  }
  f = message.getReturnWordTiming();
  if (f) {
    writer.writeBool(
      8,
      f
    );
  }
  f = message.getReturnEndOfSpeechCandidate();
  if (f) {
    writer.writeBool(
      9,
      f
    );
  }
  f = message.getReturnTurnDecisions();
  if (f) {
    writer.writeBool(
      10,
      f
    );
  }
  f = message.getReturnProcessingMetrics();
  if (f) {
    writer.writeBool(
      11,
      f
    );
  }
};


/**
 * optional bool return_start_of_speech = 1;
 * @return {boolean}
 */
proto.ondewo.s2t.TranscriptionReturnOptions.prototype.getReturnStartOfSpeech = function() {
  return /** @type {boolean} */ (jspb.Message.getBooleanFieldWithDefault(this, 1, false));
};


/**
 * @param {boolean} value
 * @return {!proto.ondewo.s2t.TranscriptionReturnOptions} returns this
 */
proto.ondewo.s2t.TranscriptionReturnOptions.prototype.setReturnStartOfSpeech = function(value) {
  return jspb.Message.setProto3BooleanField(this, 1, value);
};


/**
 * optional bool return_audio = 2;
 * @return {boolean}
 */
proto.ondewo.s2t.TranscriptionReturnOptions.prototype.getReturnAudio = function() {
  return /** @type {boolean} */ (jspb.Message.getBooleanFieldWithDefault(this, 2, false));
};


/**
 * @param {boolean} value
 * @return {!proto.ondewo.s2t.TranscriptionReturnOptions} returns this
 */
proto.ondewo.s2t.TranscriptionReturnOptions.prototype.setReturnAudio = function(value) {
  return jspb.Message.setProto3BooleanField(this, 2, value);
};


/**
 * optional bool return_confidence_score = 3;
 * @return {boolean}
 */
proto.ondewo.s2t.TranscriptionReturnOptions.prototype.getReturnConfidenceScore = function() {
  return /** @type {boolean} */ (jspb.Message.getBooleanFieldWithDefault(this, 3, false));
};


/**
 * @param {boolean} value
 * @return {!proto.ondewo.s2t.TranscriptionReturnOptions} returns this
 */
proto.ondewo.s2t.TranscriptionReturnOptions.prototype.setReturnConfidenceScore = function(value) {
  return jspb.Message.setProto3BooleanField(this, 3, value);
};


/**
 * optional bool return_alternative_transcriptions = 4;
 * @return {boolean}
 */
proto.ondewo.s2t.TranscriptionReturnOptions.prototype.getReturnAlternativeTranscriptions = function() {
  return /** @type {boolean} */ (jspb.Message.getBooleanFieldWithDefault(this, 4, false));
};


/**
 * @param {boolean} value
 * @return {!proto.ondewo.s2t.TranscriptionReturnOptions} returns this
 */
proto.ondewo.s2t.TranscriptionReturnOptions.prototype.setReturnAlternativeTranscriptions = function(value) {
  return jspb.Message.setProto3BooleanField(this, 4, value);
};


/**
 * optional int32 return_alternative_transcriptions_nr = 5;
 * @return {number}
 */
proto.ondewo.s2t.TranscriptionReturnOptions.prototype.getReturnAlternativeTranscriptionsNr = function() {
  return /** @type {number} */ (jspb.Message.getFieldWithDefault(this, 5, 0));
};


/**
 * @param {number} value
 * @return {!proto.ondewo.s2t.TranscriptionReturnOptions} returns this
 */
proto.ondewo.s2t.TranscriptionReturnOptions.prototype.setReturnAlternativeTranscriptionsNr = function(value) {
  return jspb.Message.setProto3IntField(this, 5, value);
};


/**
 * optional bool return_alternative_words = 6;
 * @return {boolean}
 */
proto.ondewo.s2t.TranscriptionReturnOptions.prototype.getReturnAlternativeWords = function() {
  return /** @type {boolean} */ (jspb.Message.getBooleanFieldWithDefault(this, 6, false));
};


/**
 * @param {boolean} value
 * @return {!proto.ondewo.s2t.TranscriptionReturnOptions} returns this
 */
proto.ondewo.s2t.TranscriptionReturnOptions.prototype.setReturnAlternativeWords = function(value) {
  return jspb.Message.setProto3BooleanField(this, 6, value);
};


/**
 * optional int32 return_alternative_words_nr = 7;
 * @return {number}
 */
proto.ondewo.s2t.TranscriptionReturnOptions.prototype.getReturnAlternativeWordsNr = function() {
  return /** @type {number} */ (jspb.Message.getFieldWithDefault(this, 7, 0));
};


/**
 * @param {number} value
 * @return {!proto.ondewo.s2t.TranscriptionReturnOptions} returns this
 */
proto.ondewo.s2t.TranscriptionReturnOptions.prototype.setReturnAlternativeWordsNr = function(value) {
  return jspb.Message.setProto3IntField(this, 7, value);
};


/**
 * optional bool return_word_timing = 8;
 * @return {boolean}
 */
proto.ondewo.s2t.TranscriptionReturnOptions.prototype.getReturnWordTiming = function() {
  return /** @type {boolean} */ (jspb.Message.getBooleanFieldWithDefault(this, 8, false));
};


/**
 * @param {boolean} value
 * @return {!proto.ondewo.s2t.TranscriptionReturnOptions} returns this
 */
proto.ondewo.s2t.TranscriptionReturnOptions.prototype.setReturnWordTiming = function(value) {
  return jspb.Message.setProto3BooleanField(this, 8, value);
};


/**
 * optional bool return_end_of_speech_candidate = 9;
 * @return {boolean}
 */
proto.ondewo.s2t.TranscriptionReturnOptions.prototype.getReturnEndOfSpeechCandidate = function() {
  return /** @type {boolean} */ (jspb.Message.getBooleanFieldWithDefault(this, 9, false));
};


/**
 * @param {boolean} value
 * @return {!proto.ondewo.s2t.TranscriptionReturnOptions} returns this
 */
proto.ondewo.s2t.TranscriptionReturnOptions.prototype.setReturnEndOfSpeechCandidate = function(value) {
  return jspb.Message.setProto3BooleanField(this, 9, value);
};


/**
 * optional bool return_turn_decisions = 10;
 * @return {boolean}
 */
proto.ondewo.s2t.TranscriptionReturnOptions.prototype.getReturnTurnDecisions = function() {
  return /** @type {boolean} */ (jspb.Message.getBooleanFieldWithDefault(this, 10, false));
};


/**
 * @param {boolean} value
 * @return {!proto.ondewo.s2t.TranscriptionReturnOptions} returns this
 */
proto.ondewo.s2t.TranscriptionReturnOptions.prototype.setReturnTurnDecisions = function(value) {
  return jspb.Message.setProto3BooleanField(this, 10, value);
};


/**
 * optional bool return_processing_metrics = 11;
 * @return {boolean}
 */
proto.ondewo.s2t.TranscriptionReturnOptions.prototype.getReturnProcessingMetrics = function() {
  return /** @type {boolean} */ (jspb.Message.getBooleanFieldWithDefault(this, 11, false));
};


/**
 * @param {boolean} value
 * @return {!proto.ondewo.s2t.TranscriptionReturnOptions} returns this
 */
proto.ondewo.s2t.TranscriptionReturnOptions.prototype.setReturnProcessingMetrics = function(value) {
  return jspb.Message.setProto3BooleanField(this, 11, value);
};



/**
 * Oneof group definitions for this message. Each group defines the field
 * numbers belonging to that group. When of these fields' value is set, all
 * other fields in the group are cleared. During deserialization, if multiple
 * fields are encountered for a group, only the last value seen will be kept.
 * @private {!Array<!Array<number>>}
 * @const
 */
proto.ondewo.s2t.UtteranceDetectionOptions.oneofGroups_ = [[1],[3]];

/**
 * @enum {number}
 */
proto.ondewo.s2t.UtteranceDetectionOptions.OneofTranscribeNotFinalCase = {
  ONEOF_TRANSCRIBE_NOT_FINAL_NOT_SET: 0,
  TRANSCRIBE_NOT_FINAL: 1
};

/**
 * @return {proto.ondewo.s2t.UtteranceDetectionOptions.OneofTranscribeNotFinalCase}
 */
proto.ondewo.s2t.UtteranceDetectionOptions.prototype.getOneofTranscribeNotFinalCase = function() {
  return /** @type {proto.ondewo.s2t.UtteranceDetectionOptions.OneofTranscribeNotFinalCase} */(jspb.Message.computeOneofCase(this, proto.ondewo.s2t.UtteranceDetectionOptions.oneofGroups_[0]));
};

/**
 * @enum {number}
 */
proto.ondewo.s2t.UtteranceDetectionOptions.OneofTurnDetectionCase = {
  ONEOF_TURN_DETECTION_NOT_SET: 0,
  TURN_DETECTION: 3
};

/**
 * @return {proto.ondewo.s2t.UtteranceDetectionOptions.OneofTurnDetectionCase}
 */
proto.ondewo.s2t.UtteranceDetectionOptions.prototype.getOneofTurnDetectionCase = function() {
  return /** @type {proto.ondewo.s2t.UtteranceDetectionOptions.OneofTurnDetectionCase} */(jspb.Message.computeOneofCase(this, proto.ondewo.s2t.UtteranceDetectionOptions.oneofGroups_[1]));
};



if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.ondewo.s2t.UtteranceDetectionOptions.prototype.toObject = function(opt_includeInstance) {
  return proto.ondewo.s2t.UtteranceDetectionOptions.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.ondewo.s2t.UtteranceDetectionOptions} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.UtteranceDetectionOptions.toObject = function(includeInstance, msg) {
  var f, obj = {
transcribeNotFinal: (f = jspb.Message.getBooleanField(msg, 1)) == null ? undefined : f,
nextChunkTimeout: jspb.Message.getFloatingPointFieldWithDefault(msg, 2, 0.0),
turnDetection: (f = msg.getTurnDetection()) && proto.ondewo.s2t.TurnDetectionOptions.toObject(includeInstance, f),
minAudioChunkSize: (f = jspb.Message.getField(msg, 4)) == null ? undefined : f,
transcribeNotFinalPeriodSeconds: (f = jspb.Message.getOptionalFloatingPointField(msg, 5)) == null ? undefined : f
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.ondewo.s2t.UtteranceDetectionOptions}
 */
proto.ondewo.s2t.UtteranceDetectionOptions.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.ondewo.s2t.UtteranceDetectionOptions;
  return proto.ondewo.s2t.UtteranceDetectionOptions.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.ondewo.s2t.UtteranceDetectionOptions} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.ondewo.s2t.UtteranceDetectionOptions}
 */
proto.ondewo.s2t.UtteranceDetectionOptions.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {boolean} */ (reader.readBool());
      msg.setTranscribeNotFinal(value);
      break;
    case 2:
      var value = /** @type {number} */ (reader.readFloat());
      msg.setNextChunkTimeout(value);
      break;
    case 3:
      var value = new proto.ondewo.s2t.TurnDetectionOptions;
      reader.readMessage(value,proto.ondewo.s2t.TurnDetectionOptions.deserializeBinaryFromReader);
      msg.setTurnDetection(value);
      break;
    case 4:
      var value = /** @type {number} */ (reader.readInt64());
      msg.setMinAudioChunkSize(value);
      break;
    case 5:
      var value = /** @type {number} */ (reader.readFloat());
      msg.setTranscribeNotFinalPeriodSeconds(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.ondewo.s2t.UtteranceDetectionOptions.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.ondewo.s2t.UtteranceDetectionOptions.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.ondewo.s2t.UtteranceDetectionOptions} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.UtteranceDetectionOptions.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = /** @type {boolean} */ (jspb.Message.getField(message, 1));
  if (f != null) {
    writer.writeBool(
      1,
      f
    );
  }
  f = message.getNextChunkTimeout();
  if (f !== 0.0) {
    writer.writeFloat(
      2,
      f
    );
  }
  f = message.getTurnDetection();
  if (f != null) {
    writer.writeMessage(
      3,
      f,
      proto.ondewo.s2t.TurnDetectionOptions.serializeBinaryToWriter
    );
  }
  f = /** @type {number} */ (jspb.Message.getField(message, 4));
  if (f != null) {
    writer.writeInt64(
      4,
      f
    );
  }
  f = /** @type {number} */ (jspb.Message.getField(message, 5));
  if (f != null) {
    writer.writeFloat(
      5,
      f
    );
  }
};


/**
 * optional bool transcribe_not_final = 1;
 * @return {boolean}
 */
proto.ondewo.s2t.UtteranceDetectionOptions.prototype.getTranscribeNotFinal = function() {
  return /** @type {boolean} */ (jspb.Message.getBooleanFieldWithDefault(this, 1, false));
};


/**
 * @param {boolean} value
 * @return {!proto.ondewo.s2t.UtteranceDetectionOptions} returns this
 */
proto.ondewo.s2t.UtteranceDetectionOptions.prototype.setTranscribeNotFinal = function(value) {
  return jspb.Message.setOneofField(this, 1, proto.ondewo.s2t.UtteranceDetectionOptions.oneofGroups_[0], value);
};


/**
 * Clears the field making it undefined.
 * @return {!proto.ondewo.s2t.UtteranceDetectionOptions} returns this
 */
proto.ondewo.s2t.UtteranceDetectionOptions.prototype.clearTranscribeNotFinal = function() {
  return jspb.Message.setOneofField(this, 1, proto.ondewo.s2t.UtteranceDetectionOptions.oneofGroups_[0], undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.UtteranceDetectionOptions.prototype.hasTranscribeNotFinal = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional float next_chunk_timeout = 2;
 * @return {number}
 */
proto.ondewo.s2t.UtteranceDetectionOptions.prototype.getNextChunkTimeout = function() {
  return /** @type {number} */ (jspb.Message.getFloatingPointFieldWithDefault(this, 2, 0.0));
};


/**
 * @param {number} value
 * @return {!proto.ondewo.s2t.UtteranceDetectionOptions} returns this
 */
proto.ondewo.s2t.UtteranceDetectionOptions.prototype.setNextChunkTimeout = function(value) {
  return jspb.Message.setProto3FloatField(this, 2, value);
};


/**
 * optional TurnDetectionOptions turn_detection = 3;
 * @return {?proto.ondewo.s2t.TurnDetectionOptions}
 */
proto.ondewo.s2t.UtteranceDetectionOptions.prototype.getTurnDetection = function() {
  return /** @type{?proto.ondewo.s2t.TurnDetectionOptions} */ (
    jspb.Message.getWrapperField(this, proto.ondewo.s2t.TurnDetectionOptions, 3));
};


/**
 * @param {?proto.ondewo.s2t.TurnDetectionOptions|undefined} value
 * @return {!proto.ondewo.s2t.UtteranceDetectionOptions} returns this
*/
proto.ondewo.s2t.UtteranceDetectionOptions.prototype.setTurnDetection = function(value) {
  return jspb.Message.setOneofWrapperField(this, 3, proto.ondewo.s2t.UtteranceDetectionOptions.oneofGroups_[1], value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.ondewo.s2t.UtteranceDetectionOptions} returns this
 */
proto.ondewo.s2t.UtteranceDetectionOptions.prototype.clearTurnDetection = function() {
  return this.setTurnDetection(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.UtteranceDetectionOptions.prototype.hasTurnDetection = function() {
  return jspb.Message.getField(this, 3) != null;
};


/**
 * optional int64 min_audio_chunk_size = 4;
 * @return {number}
 */
proto.ondewo.s2t.UtteranceDetectionOptions.prototype.getMinAudioChunkSize = function() {
  return /** @type {number} */ (jspb.Message.getFieldWithDefault(this, 4, 0));
};


/**
 * @param {number} value
 * @return {!proto.ondewo.s2t.UtteranceDetectionOptions} returns this
 */
proto.ondewo.s2t.UtteranceDetectionOptions.prototype.setMinAudioChunkSize = function(value) {
  return jspb.Message.setField(this, 4, value);
};


/**
 * Clears the field making it undefined.
 * @return {!proto.ondewo.s2t.UtteranceDetectionOptions} returns this
 */
proto.ondewo.s2t.UtteranceDetectionOptions.prototype.clearMinAudioChunkSize = function() {
  return jspb.Message.setField(this, 4, undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.UtteranceDetectionOptions.prototype.hasMinAudioChunkSize = function() {
  return jspb.Message.getField(this, 4) != null;
};


/**
 * optional float transcribe_not_final_period_seconds = 5;
 * @return {number}
 */
proto.ondewo.s2t.UtteranceDetectionOptions.prototype.getTranscribeNotFinalPeriodSeconds = function() {
  return /** @type {number} */ (jspb.Message.getFloatingPointFieldWithDefault(this, 5, 0.0));
};


/**
 * @param {number} value
 * @return {!proto.ondewo.s2t.UtteranceDetectionOptions} returns this
 */
proto.ondewo.s2t.UtteranceDetectionOptions.prototype.setTranscribeNotFinalPeriodSeconds = function(value) {
  return jspb.Message.setField(this, 5, value);
};


/**
 * Clears the field making it undefined.
 * @return {!proto.ondewo.s2t.UtteranceDetectionOptions} returns this
 */
proto.ondewo.s2t.UtteranceDetectionOptions.prototype.clearTranscribeNotFinalPeriodSeconds = function() {
  return jspb.Message.setField(this, 5, undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.UtteranceDetectionOptions.prototype.hasTranscribeNotFinalPeriodSeconds = function() {
  return jspb.Message.getField(this, 5) != null;
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.ondewo.s2t.PostProcessingOptions.prototype.toObject = function(opt_includeInstance) {
  return proto.ondewo.s2t.PostProcessingOptions.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.ondewo.s2t.PostProcessingOptions} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.PostProcessingOptions.toObject = function(includeInstance, msg) {
  var f, obj = {
spellingCorrection: jspb.Message.getBooleanFieldWithDefault(msg, 1, false),
normalize: jspb.Message.getBooleanFieldWithDefault(msg, 2, false),
config: (f = msg.getConfig()) && proto.ondewo.s2t.PostProcessing.toObject(includeInstance, f),
llmPostProcessing: jspb.Message.getBooleanFieldWithDefault(msg, 4, false)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.ondewo.s2t.PostProcessingOptions}
 */
proto.ondewo.s2t.PostProcessingOptions.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.ondewo.s2t.PostProcessingOptions;
  return proto.ondewo.s2t.PostProcessingOptions.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.ondewo.s2t.PostProcessingOptions} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.ondewo.s2t.PostProcessingOptions}
 */
proto.ondewo.s2t.PostProcessingOptions.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {boolean} */ (reader.readBool());
      msg.setSpellingCorrection(value);
      break;
    case 2:
      var value = /** @type {boolean} */ (reader.readBool());
      msg.setNormalize(value);
      break;
    case 3:
      var value = new proto.ondewo.s2t.PostProcessing;
      reader.readMessage(value,proto.ondewo.s2t.PostProcessing.deserializeBinaryFromReader);
      msg.setConfig(value);
      break;
    case 4:
      var value = /** @type {boolean} */ (reader.readBool());
      msg.setLlmPostProcessing(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.ondewo.s2t.PostProcessingOptions.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.ondewo.s2t.PostProcessingOptions.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.ondewo.s2t.PostProcessingOptions} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.PostProcessingOptions.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getSpellingCorrection();
  if (f) {
    writer.writeBool(
      1,
      f
    );
  }
  f = message.getNormalize();
  if (f) {
    writer.writeBool(
      2,
      f
    );
  }
  f = message.getConfig();
  if (f != null) {
    writer.writeMessage(
      3,
      f,
      proto.ondewo.s2t.PostProcessing.serializeBinaryToWriter
    );
  }
  f = message.getLlmPostProcessing();
  if (f) {
    writer.writeBool(
      4,
      f
    );
  }
};


/**
 * optional bool spelling_correction = 1;
 * @return {boolean}
 */
proto.ondewo.s2t.PostProcessingOptions.prototype.getSpellingCorrection = function() {
  return /** @type {boolean} */ (jspb.Message.getBooleanFieldWithDefault(this, 1, false));
};


/**
 * @param {boolean} value
 * @return {!proto.ondewo.s2t.PostProcessingOptions} returns this
 */
proto.ondewo.s2t.PostProcessingOptions.prototype.setSpellingCorrection = function(value) {
  return jspb.Message.setProto3BooleanField(this, 1, value);
};


/**
 * optional bool normalize = 2;
 * @return {boolean}
 */
proto.ondewo.s2t.PostProcessingOptions.prototype.getNormalize = function() {
  return /** @type {boolean} */ (jspb.Message.getBooleanFieldWithDefault(this, 2, false));
};


/**
 * @param {boolean} value
 * @return {!proto.ondewo.s2t.PostProcessingOptions} returns this
 */
proto.ondewo.s2t.PostProcessingOptions.prototype.setNormalize = function(value) {
  return jspb.Message.setProto3BooleanField(this, 2, value);
};


/**
 * optional PostProcessing config = 3;
 * @return {?proto.ondewo.s2t.PostProcessing}
 */
proto.ondewo.s2t.PostProcessingOptions.prototype.getConfig = function() {
  return /** @type{?proto.ondewo.s2t.PostProcessing} */ (
    jspb.Message.getWrapperField(this, proto.ondewo.s2t.PostProcessing, 3));
};


/**
 * @param {?proto.ondewo.s2t.PostProcessing|undefined} value
 * @return {!proto.ondewo.s2t.PostProcessingOptions} returns this
*/
proto.ondewo.s2t.PostProcessingOptions.prototype.setConfig = function(value) {
  return jspb.Message.setWrapperField(this, 3, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.ondewo.s2t.PostProcessingOptions} returns this
 */
proto.ondewo.s2t.PostProcessingOptions.prototype.clearConfig = function() {
  return this.setConfig(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.PostProcessingOptions.prototype.hasConfig = function() {
  return jspb.Message.getField(this, 3) != null;
};


/**
 * optional bool llm_post_processing = 4;
 * @return {boolean}
 */
proto.ondewo.s2t.PostProcessingOptions.prototype.getLlmPostProcessing = function() {
  return /** @type {boolean} */ (jspb.Message.getBooleanFieldWithDefault(this, 4, false));
};


/**
 * @param {boolean} value
 * @return {!proto.ondewo.s2t.PostProcessingOptions} returns this
 */
proto.ondewo.s2t.PostProcessingOptions.prototype.setLlmPostProcessing = function(value) {
  return jspb.Message.setProto3BooleanField(this, 4, value);
};



/**
 * List of repeated fields within this message type.
 * @private {!Array<number>}
 * @const
 */
proto.ondewo.s2t.Transcription.repeatedFields_ = [3,4];



if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.ondewo.s2t.Transcription.prototype.toObject = function(opt_includeInstance) {
  return proto.ondewo.s2t.Transcription.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.ondewo.s2t.Transcription} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.Transcription.toObject = function(includeInstance, msg) {
  var f, obj = {
transcription: jspb.Message.getFieldWithDefault(msg, 1, ""),
confidenceScore: jspb.Message.getFloatingPointFieldWithDefault(msg, 2, 0.0),
wordsList: jspb.Message.toObjectList(msg.getWordsList(),
    proto.ondewo.s2t.WordDetail.toObject, includeInstance),
alternativesList: jspb.Message.toObjectList(msg.getAlternativesList(),
    proto.ondewo.s2t.TranscriptionAlternative.toObject, includeInstance),
detectedLanguage: jspb.Message.getFieldWithDefault(msg, 20, "")
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.ondewo.s2t.Transcription}
 */
proto.ondewo.s2t.Transcription.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.ondewo.s2t.Transcription;
  return proto.ondewo.s2t.Transcription.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.ondewo.s2t.Transcription} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.ondewo.s2t.Transcription}
 */
proto.ondewo.s2t.Transcription.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {string} */ (reader.readString());
      msg.setTranscription(value);
      break;
    case 2:
      var value = /** @type {number} */ (reader.readFloat());
      msg.setConfidenceScore(value);
      break;
    case 3:
      var value = new proto.ondewo.s2t.WordDetail;
      reader.readMessage(value,proto.ondewo.s2t.WordDetail.deserializeBinaryFromReader);
      msg.addWords(value);
      break;
    case 4:
      var value = new proto.ondewo.s2t.TranscriptionAlternative;
      reader.readMessage(value,proto.ondewo.s2t.TranscriptionAlternative.deserializeBinaryFromReader);
      msg.addAlternatives(value);
      break;
    case 20:
      var value = /** @type {string} */ (reader.readString());
      msg.setDetectedLanguage(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.ondewo.s2t.Transcription.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.ondewo.s2t.Transcription.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.ondewo.s2t.Transcription} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.Transcription.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getTranscription();
  if (f.length > 0) {
    writer.writeString(
      1,
      f
    );
  }
  f = message.getConfidenceScore();
  if (f !== 0.0) {
    writer.writeFloat(
      2,
      f
    );
  }
  f = message.getWordsList();
  if (f.length > 0) {
    writer.writeRepeatedMessage(
      3,
      f,
      proto.ondewo.s2t.WordDetail.serializeBinaryToWriter
    );
  }
  f = message.getAlternativesList();
  if (f.length > 0) {
    writer.writeRepeatedMessage(
      4,
      f,
      proto.ondewo.s2t.TranscriptionAlternative.serializeBinaryToWriter
    );
  }
  f = message.getDetectedLanguage();
  if (f.length > 0) {
    writer.writeString(
      20,
      f
    );
  }
};


/**
 * optional string transcription = 1;
 * @return {string}
 */
proto.ondewo.s2t.Transcription.prototype.getTranscription = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 1, ""));
};


/**
 * @param {string} value
 * @return {!proto.ondewo.s2t.Transcription} returns this
 */
proto.ondewo.s2t.Transcription.prototype.setTranscription = function(value) {
  return jspb.Message.setProto3StringField(this, 1, value);
};


/**
 * optional float confidence_score = 2;
 * @return {number}
 */
proto.ondewo.s2t.Transcription.prototype.getConfidenceScore = function() {
  return /** @type {number} */ (jspb.Message.getFloatingPointFieldWithDefault(this, 2, 0.0));
};


/**
 * @param {number} value
 * @return {!proto.ondewo.s2t.Transcription} returns this
 */
proto.ondewo.s2t.Transcription.prototype.setConfidenceScore = function(value) {
  return jspb.Message.setProto3FloatField(this, 2, value);
};


/**
 * repeated WordDetail words = 3;
 * @return {!Array<!proto.ondewo.s2t.WordDetail>}
 */
proto.ondewo.s2t.Transcription.prototype.getWordsList = function() {
  return /** @type{!Array<!proto.ondewo.s2t.WordDetail>} */ (
    jspb.Message.getRepeatedWrapperField(this, proto.ondewo.s2t.WordDetail, 3));
};


/**
 * @param {!Array<!proto.ondewo.s2t.WordDetail>} value
 * @return {!proto.ondewo.s2t.Transcription} returns this
*/
proto.ondewo.s2t.Transcription.prototype.setWordsList = function(value) {
  return jspb.Message.setRepeatedWrapperField(this, 3, value);
};


/**
 * @param {!proto.ondewo.s2t.WordDetail=} opt_value
 * @param {number=} opt_index
 * @return {!proto.ondewo.s2t.WordDetail}
 */
proto.ondewo.s2t.Transcription.prototype.addWords = function(opt_value, opt_index) {
  return jspb.Message.addToRepeatedWrapperField(this, 3, opt_value, proto.ondewo.s2t.WordDetail, opt_index);
};


/**
 * Clears the list making it empty but non-null.
 * @return {!proto.ondewo.s2t.Transcription} returns this
 */
proto.ondewo.s2t.Transcription.prototype.clearWordsList = function() {
  return this.setWordsList([]);
};


/**
 * repeated TranscriptionAlternative alternatives = 4;
 * @return {!Array<!proto.ondewo.s2t.TranscriptionAlternative>}
 */
proto.ondewo.s2t.Transcription.prototype.getAlternativesList = function() {
  return /** @type{!Array<!proto.ondewo.s2t.TranscriptionAlternative>} */ (
    jspb.Message.getRepeatedWrapperField(this, proto.ondewo.s2t.TranscriptionAlternative, 4));
};


/**
 * @param {!Array<!proto.ondewo.s2t.TranscriptionAlternative>} value
 * @return {!proto.ondewo.s2t.Transcription} returns this
*/
proto.ondewo.s2t.Transcription.prototype.setAlternativesList = function(value) {
  return jspb.Message.setRepeatedWrapperField(this, 4, value);
};


/**
 * @param {!proto.ondewo.s2t.TranscriptionAlternative=} opt_value
 * @param {number=} opt_index
 * @return {!proto.ondewo.s2t.TranscriptionAlternative}
 */
proto.ondewo.s2t.Transcription.prototype.addAlternatives = function(opt_value, opt_index) {
  return jspb.Message.addToRepeatedWrapperField(this, 4, opt_value, proto.ondewo.s2t.TranscriptionAlternative, opt_index);
};


/**
 * Clears the list making it empty but non-null.
 * @return {!proto.ondewo.s2t.Transcription} returns this
 */
proto.ondewo.s2t.Transcription.prototype.clearAlternativesList = function() {
  return this.setAlternativesList([]);
};


/**
 * optional string detected_language = 20;
 * @return {string}
 */
proto.ondewo.s2t.Transcription.prototype.getDetectedLanguage = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 20, ""));
};


/**
 * @param {string} value
 * @return {!proto.ondewo.s2t.Transcription} returns this
 */
proto.ondewo.s2t.Transcription.prototype.setDetectedLanguage = function(value) {
  return jspb.Message.setProto3StringField(this, 20, value);
};



/**
 * List of repeated fields within this message type.
 * @private {!Array<number>}
 * @const
 */
proto.ondewo.s2t.TranscriptionAlternative.repeatedFields_ = [3];



if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.ondewo.s2t.TranscriptionAlternative.prototype.toObject = function(opt_includeInstance) {
  return proto.ondewo.s2t.TranscriptionAlternative.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.ondewo.s2t.TranscriptionAlternative} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.TranscriptionAlternative.toObject = function(includeInstance, msg) {
  var f, obj = {
transcript: jspb.Message.getFieldWithDefault(msg, 1, ""),
confidence: jspb.Message.getFloatingPointFieldWithDefault(msg, 2, 0.0),
wordsList: jspb.Message.toObjectList(msg.getWordsList(),
    proto.ondewo.s2t.WordDetail.toObject, includeInstance)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.ondewo.s2t.TranscriptionAlternative}
 */
proto.ondewo.s2t.TranscriptionAlternative.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.ondewo.s2t.TranscriptionAlternative;
  return proto.ondewo.s2t.TranscriptionAlternative.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.ondewo.s2t.TranscriptionAlternative} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.ondewo.s2t.TranscriptionAlternative}
 */
proto.ondewo.s2t.TranscriptionAlternative.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {string} */ (reader.readString());
      msg.setTranscript(value);
      break;
    case 2:
      var value = /** @type {number} */ (reader.readFloat());
      msg.setConfidence(value);
      break;
    case 3:
      var value = new proto.ondewo.s2t.WordDetail;
      reader.readMessage(value,proto.ondewo.s2t.WordDetail.deserializeBinaryFromReader);
      msg.addWords(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.ondewo.s2t.TranscriptionAlternative.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.ondewo.s2t.TranscriptionAlternative.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.ondewo.s2t.TranscriptionAlternative} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.TranscriptionAlternative.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getTranscript();
  if (f.length > 0) {
    writer.writeString(
      1,
      f
    );
  }
  f = message.getConfidence();
  if (f !== 0.0) {
    writer.writeFloat(
      2,
      f
    );
  }
  f = message.getWordsList();
  if (f.length > 0) {
    writer.writeRepeatedMessage(
      3,
      f,
      proto.ondewo.s2t.WordDetail.serializeBinaryToWriter
    );
  }
};


/**
 * optional string transcript = 1;
 * @return {string}
 */
proto.ondewo.s2t.TranscriptionAlternative.prototype.getTranscript = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 1, ""));
};


/**
 * @param {string} value
 * @return {!proto.ondewo.s2t.TranscriptionAlternative} returns this
 */
proto.ondewo.s2t.TranscriptionAlternative.prototype.setTranscript = function(value) {
  return jspb.Message.setProto3StringField(this, 1, value);
};


/**
 * optional float confidence = 2;
 * @return {number}
 */
proto.ondewo.s2t.TranscriptionAlternative.prototype.getConfidence = function() {
  return /** @type {number} */ (jspb.Message.getFloatingPointFieldWithDefault(this, 2, 0.0));
};


/**
 * @param {number} value
 * @return {!proto.ondewo.s2t.TranscriptionAlternative} returns this
 */
proto.ondewo.s2t.TranscriptionAlternative.prototype.setConfidence = function(value) {
  return jspb.Message.setProto3FloatField(this, 2, value);
};


/**
 * repeated WordDetail words = 3;
 * @return {!Array<!proto.ondewo.s2t.WordDetail>}
 */
proto.ondewo.s2t.TranscriptionAlternative.prototype.getWordsList = function() {
  return /** @type{!Array<!proto.ondewo.s2t.WordDetail>} */ (
    jspb.Message.getRepeatedWrapperField(this, proto.ondewo.s2t.WordDetail, 3));
};


/**
 * @param {!Array<!proto.ondewo.s2t.WordDetail>} value
 * @return {!proto.ondewo.s2t.TranscriptionAlternative} returns this
*/
proto.ondewo.s2t.TranscriptionAlternative.prototype.setWordsList = function(value) {
  return jspb.Message.setRepeatedWrapperField(this, 3, value);
};


/**
 * @param {!proto.ondewo.s2t.WordDetail=} opt_value
 * @param {number=} opt_index
 * @return {!proto.ondewo.s2t.WordDetail}
 */
proto.ondewo.s2t.TranscriptionAlternative.prototype.addWords = function(opt_value, opt_index) {
  return jspb.Message.addToRepeatedWrapperField(this, 3, opt_value, proto.ondewo.s2t.WordDetail, opt_index);
};


/**
 * Clears the list making it empty but non-null.
 * @return {!proto.ondewo.s2t.TranscriptionAlternative} returns this
 */
proto.ondewo.s2t.TranscriptionAlternative.prototype.clearWordsList = function() {
  return this.setWordsList([]);
};



/**
 * List of repeated fields within this message type.
 * @private {!Array<number>}
 * @const
 */
proto.ondewo.s2t.WordDetail.repeatedFields_ = [5];



if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.ondewo.s2t.WordDetail.prototype.toObject = function(opt_includeInstance) {
  return proto.ondewo.s2t.WordDetail.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.ondewo.s2t.WordDetail} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.WordDetail.toObject = function(includeInstance, msg) {
  var f, obj = {
startTime: jspb.Message.getFloatingPointFieldWithDefault(msg, 1, 0.0),
endTime: jspb.Message.getFloatingPointFieldWithDefault(msg, 2, 0.0),
word: jspb.Message.getFieldWithDefault(msg, 3, ""),
confidence: jspb.Message.getFloatingPointFieldWithDefault(msg, 4, 0.0),
wordAlternativesList: jspb.Message.toObjectList(msg.getWordAlternativesList(),
    proto.ondewo.s2t.WordAlternative.toObject, includeInstance)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.ondewo.s2t.WordDetail}
 */
proto.ondewo.s2t.WordDetail.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.ondewo.s2t.WordDetail;
  return proto.ondewo.s2t.WordDetail.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.ondewo.s2t.WordDetail} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.ondewo.s2t.WordDetail}
 */
proto.ondewo.s2t.WordDetail.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {number} */ (reader.readFloat());
      msg.setStartTime(value);
      break;
    case 2:
      var value = /** @type {number} */ (reader.readFloat());
      msg.setEndTime(value);
      break;
    case 3:
      var value = /** @type {string} */ (reader.readString());
      msg.setWord(value);
      break;
    case 4:
      var value = /** @type {number} */ (reader.readFloat());
      msg.setConfidence(value);
      break;
    case 5:
      var value = new proto.ondewo.s2t.WordAlternative;
      reader.readMessage(value,proto.ondewo.s2t.WordAlternative.deserializeBinaryFromReader);
      msg.addWordAlternatives(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.ondewo.s2t.WordDetail.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.ondewo.s2t.WordDetail.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.ondewo.s2t.WordDetail} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.WordDetail.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getStartTime();
  if (f !== 0.0) {
    writer.writeFloat(
      1,
      f
    );
  }
  f = message.getEndTime();
  if (f !== 0.0) {
    writer.writeFloat(
      2,
      f
    );
  }
  f = message.getWord();
  if (f.length > 0) {
    writer.writeString(
      3,
      f
    );
  }
  f = message.getConfidence();
  if (f !== 0.0) {
    writer.writeFloat(
      4,
      f
    );
  }
  f = message.getWordAlternativesList();
  if (f.length > 0) {
    writer.writeRepeatedMessage(
      5,
      f,
      proto.ondewo.s2t.WordAlternative.serializeBinaryToWriter
    );
  }
};


/**
 * optional float start_time = 1;
 * @return {number}
 */
proto.ondewo.s2t.WordDetail.prototype.getStartTime = function() {
  return /** @type {number} */ (jspb.Message.getFloatingPointFieldWithDefault(this, 1, 0.0));
};


/**
 * @param {number} value
 * @return {!proto.ondewo.s2t.WordDetail} returns this
 */
proto.ondewo.s2t.WordDetail.prototype.setStartTime = function(value) {
  return jspb.Message.setProto3FloatField(this, 1, value);
};


/**
 * optional float end_time = 2;
 * @return {number}
 */
proto.ondewo.s2t.WordDetail.prototype.getEndTime = function() {
  return /** @type {number} */ (jspb.Message.getFloatingPointFieldWithDefault(this, 2, 0.0));
};


/**
 * @param {number} value
 * @return {!proto.ondewo.s2t.WordDetail} returns this
 */
proto.ondewo.s2t.WordDetail.prototype.setEndTime = function(value) {
  return jspb.Message.setProto3FloatField(this, 2, value);
};


/**
 * optional string word = 3;
 * @return {string}
 */
proto.ondewo.s2t.WordDetail.prototype.getWord = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 3, ""));
};


/**
 * @param {string} value
 * @return {!proto.ondewo.s2t.WordDetail} returns this
 */
proto.ondewo.s2t.WordDetail.prototype.setWord = function(value) {
  return jspb.Message.setProto3StringField(this, 3, value);
};


/**
 * optional float confidence = 4;
 * @return {number}
 */
proto.ondewo.s2t.WordDetail.prototype.getConfidence = function() {
  return /** @type {number} */ (jspb.Message.getFloatingPointFieldWithDefault(this, 4, 0.0));
};


/**
 * @param {number} value
 * @return {!proto.ondewo.s2t.WordDetail} returns this
 */
proto.ondewo.s2t.WordDetail.prototype.setConfidence = function(value) {
  return jspb.Message.setProto3FloatField(this, 4, value);
};


/**
 * repeated WordAlternative word_alternatives = 5;
 * @return {!Array<!proto.ondewo.s2t.WordAlternative>}
 */
proto.ondewo.s2t.WordDetail.prototype.getWordAlternativesList = function() {
  return /** @type{!Array<!proto.ondewo.s2t.WordAlternative>} */ (
    jspb.Message.getRepeatedWrapperField(this, proto.ondewo.s2t.WordAlternative, 5));
};


/**
 * @param {!Array<!proto.ondewo.s2t.WordAlternative>} value
 * @return {!proto.ondewo.s2t.WordDetail} returns this
*/
proto.ondewo.s2t.WordDetail.prototype.setWordAlternativesList = function(value) {
  return jspb.Message.setRepeatedWrapperField(this, 5, value);
};


/**
 * @param {!proto.ondewo.s2t.WordAlternative=} opt_value
 * @param {number=} opt_index
 * @return {!proto.ondewo.s2t.WordAlternative}
 */
proto.ondewo.s2t.WordDetail.prototype.addWordAlternatives = function(opt_value, opt_index) {
  return jspb.Message.addToRepeatedWrapperField(this, 5, opt_value, proto.ondewo.s2t.WordAlternative, opt_index);
};


/**
 * Clears the list making it empty but non-null.
 * @return {!proto.ondewo.s2t.WordDetail} returns this
 */
proto.ondewo.s2t.WordDetail.prototype.clearWordAlternativesList = function() {
  return this.setWordAlternativesList([]);
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.ondewo.s2t.WordAlternative.prototype.toObject = function(opt_includeInstance) {
  return proto.ondewo.s2t.WordAlternative.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.ondewo.s2t.WordAlternative} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.WordAlternative.toObject = function(includeInstance, msg) {
  var f, obj = {
word: jspb.Message.getFieldWithDefault(msg, 1, ""),
confidence: jspb.Message.getFloatingPointFieldWithDefault(msg, 2, 0.0)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.ondewo.s2t.WordAlternative}
 */
proto.ondewo.s2t.WordAlternative.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.ondewo.s2t.WordAlternative;
  return proto.ondewo.s2t.WordAlternative.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.ondewo.s2t.WordAlternative} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.ondewo.s2t.WordAlternative}
 */
proto.ondewo.s2t.WordAlternative.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {string} */ (reader.readString());
      msg.setWord(value);
      break;
    case 2:
      var value = /** @type {number} */ (reader.readFloat());
      msg.setConfidence(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.ondewo.s2t.WordAlternative.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.ondewo.s2t.WordAlternative.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.ondewo.s2t.WordAlternative} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.WordAlternative.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getWord();
  if (f.length > 0) {
    writer.writeString(
      1,
      f
    );
  }
  f = message.getConfidence();
  if (f !== 0.0) {
    writer.writeFloat(
      2,
      f
    );
  }
};


/**
 * optional string word = 1;
 * @return {string}
 */
proto.ondewo.s2t.WordAlternative.prototype.getWord = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 1, ""));
};


/**
 * @param {string} value
 * @return {!proto.ondewo.s2t.WordAlternative} returns this
 */
proto.ondewo.s2t.WordAlternative.prototype.setWord = function(value) {
  return jspb.Message.setProto3StringField(this, 1, value);
};


/**
 * optional float confidence = 2;
 * @return {number}
 */
proto.ondewo.s2t.WordAlternative.prototype.getConfidence = function() {
  return /** @type {number} */ (jspb.Message.getFloatingPointFieldWithDefault(this, 2, 0.0));
};


/**
 * @param {number} value
 * @return {!proto.ondewo.s2t.WordAlternative} returns this
 */
proto.ondewo.s2t.WordAlternative.prototype.setConfidence = function(value) {
  return jspb.Message.setProto3FloatField(this, 2, value);
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.ondewo.s2t.TranscribeStreamRequest.prototype.toObject = function(opt_includeInstance) {
  return proto.ondewo.s2t.TranscribeStreamRequest.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.ondewo.s2t.TranscribeStreamRequest} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.TranscribeStreamRequest.toObject = function(includeInstance, msg) {
  var f, obj = {
audioChunk: msg.getAudioChunk_asB64(),
endOfStream: jspb.Message.getBooleanFieldWithDefault(msg, 2, false),
config: (f = msg.getConfig()) && proto.ondewo.s2t.TranscribeRequestConfig.toObject(includeInstance, f),
muteAudio: jspb.Message.getBooleanFieldWithDefault(msg, 4, false)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.ondewo.s2t.TranscribeStreamRequest}
 */
proto.ondewo.s2t.TranscribeStreamRequest.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.ondewo.s2t.TranscribeStreamRequest;
  return proto.ondewo.s2t.TranscribeStreamRequest.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.ondewo.s2t.TranscribeStreamRequest} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.ondewo.s2t.TranscribeStreamRequest}
 */
proto.ondewo.s2t.TranscribeStreamRequest.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {!Uint8Array} */ (reader.readBytes());
      msg.setAudioChunk(value);
      break;
    case 2:
      var value = /** @type {boolean} */ (reader.readBool());
      msg.setEndOfStream(value);
      break;
    case 3:
      var value = new proto.ondewo.s2t.TranscribeRequestConfig;
      reader.readMessage(value,proto.ondewo.s2t.TranscribeRequestConfig.deserializeBinaryFromReader);
      msg.setConfig(value);
      break;
    case 4:
      var value = /** @type {boolean} */ (reader.readBool());
      msg.setMuteAudio(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.ondewo.s2t.TranscribeStreamRequest.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.ondewo.s2t.TranscribeStreamRequest.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.ondewo.s2t.TranscribeStreamRequest} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.TranscribeStreamRequest.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getAudioChunk_asU8();
  if (f.length > 0) {
    writer.writeBytes(
      1,
      f
    );
  }
  f = message.getEndOfStream();
  if (f) {
    writer.writeBool(
      2,
      f
    );
  }
  f = message.getConfig();
  if (f != null) {
    writer.writeMessage(
      3,
      f,
      proto.ondewo.s2t.TranscribeRequestConfig.serializeBinaryToWriter
    );
  }
  f = message.getMuteAudio();
  if (f) {
    writer.writeBool(
      4,
      f
    );
  }
};


/**
 * optional bytes audio_chunk = 1;
 * @return {!(string|Uint8Array)}
 */
proto.ondewo.s2t.TranscribeStreamRequest.prototype.getAudioChunk = function() {
  return /** @type {!(string|Uint8Array)} */ (jspb.Message.getFieldWithDefault(this, 1, ""));
};


/**
 * optional bytes audio_chunk = 1;
 * This is a type-conversion wrapper around `getAudioChunk()`
 * @return {string}
 */
proto.ondewo.s2t.TranscribeStreamRequest.prototype.getAudioChunk_asB64 = function() {
  return /** @type {string} */ (jspb.Message.bytesAsB64(
      this.getAudioChunk()));
};


/**
 * optional bytes audio_chunk = 1;
 * Note that Uint8Array is not supported on all browsers.
 * @see http://caniuse.com/Uint8Array
 * This is a type-conversion wrapper around `getAudioChunk()`
 * @return {!Uint8Array}
 */
proto.ondewo.s2t.TranscribeStreamRequest.prototype.getAudioChunk_asU8 = function() {
  return /** @type {!Uint8Array} */ (jspb.Message.bytesAsU8(
      this.getAudioChunk()));
};


/**
 * @param {!(string|Uint8Array)} value
 * @return {!proto.ondewo.s2t.TranscribeStreamRequest} returns this
 */
proto.ondewo.s2t.TranscribeStreamRequest.prototype.setAudioChunk = function(value) {
  return jspb.Message.setProto3BytesField(this, 1, value);
};


/**
 * optional bool end_of_stream = 2;
 * @return {boolean}
 */
proto.ondewo.s2t.TranscribeStreamRequest.prototype.getEndOfStream = function() {
  return /** @type {boolean} */ (jspb.Message.getBooleanFieldWithDefault(this, 2, false));
};


/**
 * @param {boolean} value
 * @return {!proto.ondewo.s2t.TranscribeStreamRequest} returns this
 */
proto.ondewo.s2t.TranscribeStreamRequest.prototype.setEndOfStream = function(value) {
  return jspb.Message.setProto3BooleanField(this, 2, value);
};


/**
 * optional TranscribeRequestConfig config = 3;
 * @return {?proto.ondewo.s2t.TranscribeRequestConfig}
 */
proto.ondewo.s2t.TranscribeStreamRequest.prototype.getConfig = function() {
  return /** @type{?proto.ondewo.s2t.TranscribeRequestConfig} */ (
    jspb.Message.getWrapperField(this, proto.ondewo.s2t.TranscribeRequestConfig, 3));
};


/**
 * @param {?proto.ondewo.s2t.TranscribeRequestConfig|undefined} value
 * @return {!proto.ondewo.s2t.TranscribeStreamRequest} returns this
*/
proto.ondewo.s2t.TranscribeStreamRequest.prototype.setConfig = function(value) {
  return jspb.Message.setWrapperField(this, 3, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.ondewo.s2t.TranscribeStreamRequest} returns this
 */
proto.ondewo.s2t.TranscribeStreamRequest.prototype.clearConfig = function() {
  return this.setConfig(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.TranscribeStreamRequest.prototype.hasConfig = function() {
  return jspb.Message.getField(this, 3) != null;
};


/**
 * optional bool mute_audio = 4;
 * @return {boolean}
 */
proto.ondewo.s2t.TranscribeStreamRequest.prototype.getMuteAudio = function() {
  return /** @type {boolean} */ (jspb.Message.getBooleanFieldWithDefault(this, 4, false));
};


/**
 * @param {boolean} value
 * @return {!proto.ondewo.s2t.TranscribeStreamRequest} returns this
 */
proto.ondewo.s2t.TranscribeStreamRequest.prototype.setMuteAudio = function(value) {
  return jspb.Message.setProto3BooleanField(this, 4, value);
};



/**
 * List of repeated fields within this message type.
 * @private {!Array<number>}
 * @const
 */
proto.ondewo.s2t.TranscribeStreamResponse.repeatedFields_ = [1];

/**
 * Oneof group definitions for this message. Each group defines the field
 * numbers belonging to that group. When of these fields' value is set, all
 * other fields in the group are cleared. During deserialization, if multiple
 * fields are encountered for a group, only the last value seen will be kept.
 * @private {!Array<!Array<number>>}
 * @const
 */
proto.ondewo.s2t.TranscribeStreamResponse.oneofGroups_ = [[8]];

/**
 * @enum {number}
 */
proto.ondewo.s2t.TranscribeStreamResponse.OneofConfigCase = {
  ONEOF_CONFIG_NOT_SET: 0,
  CONFIG: 8
};

/**
 * @return {proto.ondewo.s2t.TranscribeStreamResponse.OneofConfigCase}
 */
proto.ondewo.s2t.TranscribeStreamResponse.prototype.getOneofConfigCase = function() {
  return /** @type {proto.ondewo.s2t.TranscribeStreamResponse.OneofConfigCase} */(jspb.Message.computeOneofCase(this, proto.ondewo.s2t.TranscribeStreamResponse.oneofGroups_[0]));
};



if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.ondewo.s2t.TranscribeStreamResponse.prototype.toObject = function(opt_includeInstance) {
  return proto.ondewo.s2t.TranscribeStreamResponse.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.ondewo.s2t.TranscribeStreamResponse} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.TranscribeStreamResponse.toObject = function(includeInstance, msg) {
  var f, obj = {
transcriptionsList: jspb.Message.toObjectList(msg.getTranscriptionsList(),
    proto.ondewo.s2t.Transcription.toObject, includeInstance),
time: jspb.Message.getFloatingPointFieldWithDefault(msg, 2, 0.0),
pb_final: jspb.Message.getBooleanFieldWithDefault(msg, 3, false),
returnAudio: jspb.Message.getBooleanFieldWithDefault(msg, 4, false),
audio: msg.getAudio_asB64(),
utteranceStart: jspb.Message.getBooleanFieldWithDefault(msg, 6, false),
audioUuid: jspb.Message.getFieldWithDefault(msg, 7, ""),
endOfSpeechCandidate: jspb.Message.getBooleanFieldWithDefault(msg, 9, false),
turnDecision: (f = msg.getTurnDecision()) && proto.ondewo.s2t.TurnDecision.toObject(includeInstance, f),
processingMetrics: (f = msg.getProcessingMetrics()) && proto.ondewo.s2t.ProcessingMetrics.toObject(includeInstance, f),
config: (f = msg.getConfig()) && proto.ondewo.s2t.TranscribeRequestConfig.toObject(includeInstance, f)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.ondewo.s2t.TranscribeStreamResponse}
 */
proto.ondewo.s2t.TranscribeStreamResponse.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.ondewo.s2t.TranscribeStreamResponse;
  return proto.ondewo.s2t.TranscribeStreamResponse.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.ondewo.s2t.TranscribeStreamResponse} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.ondewo.s2t.TranscribeStreamResponse}
 */
proto.ondewo.s2t.TranscribeStreamResponse.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new proto.ondewo.s2t.Transcription;
      reader.readMessage(value,proto.ondewo.s2t.Transcription.deserializeBinaryFromReader);
      msg.addTranscriptions(value);
      break;
    case 2:
      var value = /** @type {number} */ (reader.readFloat());
      msg.setTime(value);
      break;
    case 3:
      var value = /** @type {boolean} */ (reader.readBool());
      msg.setFinal(value);
      break;
    case 4:
      var value = /** @type {boolean} */ (reader.readBool());
      msg.setReturnAudio(value);
      break;
    case 5:
      var value = /** @type {!Uint8Array} */ (reader.readBytes());
      msg.setAudio(value);
      break;
    case 6:
      var value = /** @type {boolean} */ (reader.readBool());
      msg.setUtteranceStart(value);
      break;
    case 7:
      var value = /** @type {string} */ (reader.readString());
      msg.setAudioUuid(value);
      break;
    case 9:
      var value = /** @type {boolean} */ (reader.readBool());
      msg.setEndOfSpeechCandidate(value);
      break;
    case 10:
      var value = new proto.ondewo.s2t.TurnDecision;
      reader.readMessage(value,proto.ondewo.s2t.TurnDecision.deserializeBinaryFromReader);
      msg.setTurnDecision(value);
      break;
    case 11:
      var value = new proto.ondewo.s2t.ProcessingMetrics;
      reader.readMessage(value,proto.ondewo.s2t.ProcessingMetrics.deserializeBinaryFromReader);
      msg.setProcessingMetrics(value);
      break;
    case 8:
      var value = new proto.ondewo.s2t.TranscribeRequestConfig;
      reader.readMessage(value,proto.ondewo.s2t.TranscribeRequestConfig.deserializeBinaryFromReader);
      msg.setConfig(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.ondewo.s2t.TranscribeStreamResponse.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.ondewo.s2t.TranscribeStreamResponse.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.ondewo.s2t.TranscribeStreamResponse} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.TranscribeStreamResponse.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getTranscriptionsList();
  if (f.length > 0) {
    writer.writeRepeatedMessage(
      1,
      f,
      proto.ondewo.s2t.Transcription.serializeBinaryToWriter
    );
  }
  f = message.getTime();
  if (f !== 0.0) {
    writer.writeFloat(
      2,
      f
    );
  }
  f = message.getFinal();
  if (f) {
    writer.writeBool(
      3,
      f
    );
  }
  f = message.getReturnAudio();
  if (f) {
    writer.writeBool(
      4,
      f
    );
  }
  f = message.getAudio_asU8();
  if (f.length > 0) {
    writer.writeBytes(
      5,
      f
    );
  }
  f = message.getUtteranceStart();
  if (f) {
    writer.writeBool(
      6,
      f
    );
  }
  f = message.getAudioUuid();
  if (f.length > 0) {
    writer.writeString(
      7,
      f
    );
  }
  f = message.getEndOfSpeechCandidate();
  if (f) {
    writer.writeBool(
      9,
      f
    );
  }
  f = message.getTurnDecision();
  if (f != null) {
    writer.writeMessage(
      10,
      f,
      proto.ondewo.s2t.TurnDecision.serializeBinaryToWriter
    );
  }
  f = message.getProcessingMetrics();
  if (f != null) {
    writer.writeMessage(
      11,
      f,
      proto.ondewo.s2t.ProcessingMetrics.serializeBinaryToWriter
    );
  }
  f = message.getConfig();
  if (f != null) {
    writer.writeMessage(
      8,
      f,
      proto.ondewo.s2t.TranscribeRequestConfig.serializeBinaryToWriter
    );
  }
};


/**
 * repeated Transcription transcriptions = 1;
 * @return {!Array<!proto.ondewo.s2t.Transcription>}
 */
proto.ondewo.s2t.TranscribeStreamResponse.prototype.getTranscriptionsList = function() {
  return /** @type{!Array<!proto.ondewo.s2t.Transcription>} */ (
    jspb.Message.getRepeatedWrapperField(this, proto.ondewo.s2t.Transcription, 1));
};


/**
 * @param {!Array<!proto.ondewo.s2t.Transcription>} value
 * @return {!proto.ondewo.s2t.TranscribeStreamResponse} returns this
*/
proto.ondewo.s2t.TranscribeStreamResponse.prototype.setTranscriptionsList = function(value) {
  return jspb.Message.setRepeatedWrapperField(this, 1, value);
};


/**
 * @param {!proto.ondewo.s2t.Transcription=} opt_value
 * @param {number=} opt_index
 * @return {!proto.ondewo.s2t.Transcription}
 */
proto.ondewo.s2t.TranscribeStreamResponse.prototype.addTranscriptions = function(opt_value, opt_index) {
  return jspb.Message.addToRepeatedWrapperField(this, 1, opt_value, proto.ondewo.s2t.Transcription, opt_index);
};


/**
 * Clears the list making it empty but non-null.
 * @return {!proto.ondewo.s2t.TranscribeStreamResponse} returns this
 */
proto.ondewo.s2t.TranscribeStreamResponse.prototype.clearTranscriptionsList = function() {
  return this.setTranscriptionsList([]);
};


/**
 * optional float time = 2;
 * @return {number}
 */
proto.ondewo.s2t.TranscribeStreamResponse.prototype.getTime = function() {
  return /** @type {number} */ (jspb.Message.getFloatingPointFieldWithDefault(this, 2, 0.0));
};


/**
 * @param {number} value
 * @return {!proto.ondewo.s2t.TranscribeStreamResponse} returns this
 */
proto.ondewo.s2t.TranscribeStreamResponse.prototype.setTime = function(value) {
  return jspb.Message.setProto3FloatField(this, 2, value);
};


/**
 * optional bool final = 3;
 * @return {boolean}
 */
proto.ondewo.s2t.TranscribeStreamResponse.prototype.getFinal = function() {
  return /** @type {boolean} */ (jspb.Message.getBooleanFieldWithDefault(this, 3, false));
};


/**
 * @param {boolean} value
 * @return {!proto.ondewo.s2t.TranscribeStreamResponse} returns this
 */
proto.ondewo.s2t.TranscribeStreamResponse.prototype.setFinal = function(value) {
  return jspb.Message.setProto3BooleanField(this, 3, value);
};


/**
 * optional bool return_audio = 4;
 * @return {boolean}
 */
proto.ondewo.s2t.TranscribeStreamResponse.prototype.getReturnAudio = function() {
  return /** @type {boolean} */ (jspb.Message.getBooleanFieldWithDefault(this, 4, false));
};


/**
 * @param {boolean} value
 * @return {!proto.ondewo.s2t.TranscribeStreamResponse} returns this
 */
proto.ondewo.s2t.TranscribeStreamResponse.prototype.setReturnAudio = function(value) {
  return jspb.Message.setProto3BooleanField(this, 4, value);
};


/**
 * optional bytes audio = 5;
 * @return {!(string|Uint8Array)}
 */
proto.ondewo.s2t.TranscribeStreamResponse.prototype.getAudio = function() {
  return /** @type {!(string|Uint8Array)} */ (jspb.Message.getFieldWithDefault(this, 5, ""));
};


/**
 * optional bytes audio = 5;
 * This is a type-conversion wrapper around `getAudio()`
 * @return {string}
 */
proto.ondewo.s2t.TranscribeStreamResponse.prototype.getAudio_asB64 = function() {
  return /** @type {string} */ (jspb.Message.bytesAsB64(
      this.getAudio()));
};


/**
 * optional bytes audio = 5;
 * Note that Uint8Array is not supported on all browsers.
 * @see http://caniuse.com/Uint8Array
 * This is a type-conversion wrapper around `getAudio()`
 * @return {!Uint8Array}
 */
proto.ondewo.s2t.TranscribeStreamResponse.prototype.getAudio_asU8 = function() {
  return /** @type {!Uint8Array} */ (jspb.Message.bytesAsU8(
      this.getAudio()));
};


/**
 * @param {!(string|Uint8Array)} value
 * @return {!proto.ondewo.s2t.TranscribeStreamResponse} returns this
 */
proto.ondewo.s2t.TranscribeStreamResponse.prototype.setAudio = function(value) {
  return jspb.Message.setProto3BytesField(this, 5, value);
};


/**
 * optional bool utterance_start = 6;
 * @return {boolean}
 */
proto.ondewo.s2t.TranscribeStreamResponse.prototype.getUtteranceStart = function() {
  return /** @type {boolean} */ (jspb.Message.getBooleanFieldWithDefault(this, 6, false));
};


/**
 * @param {boolean} value
 * @return {!proto.ondewo.s2t.TranscribeStreamResponse} returns this
 */
proto.ondewo.s2t.TranscribeStreamResponse.prototype.setUtteranceStart = function(value) {
  return jspb.Message.setProto3BooleanField(this, 6, value);
};


/**
 * optional string audio_uuid = 7;
 * @return {string}
 */
proto.ondewo.s2t.TranscribeStreamResponse.prototype.getAudioUuid = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 7, ""));
};


/**
 * @param {string} value
 * @return {!proto.ondewo.s2t.TranscribeStreamResponse} returns this
 */
proto.ondewo.s2t.TranscribeStreamResponse.prototype.setAudioUuid = function(value) {
  return jspb.Message.setProto3StringField(this, 7, value);
};


/**
 * optional bool end_of_speech_candidate = 9;
 * @return {boolean}
 */
proto.ondewo.s2t.TranscribeStreamResponse.prototype.getEndOfSpeechCandidate = function() {
  return /** @type {boolean} */ (jspb.Message.getBooleanFieldWithDefault(this, 9, false));
};


/**
 * @param {boolean} value
 * @return {!proto.ondewo.s2t.TranscribeStreamResponse} returns this
 */
proto.ondewo.s2t.TranscribeStreamResponse.prototype.setEndOfSpeechCandidate = function(value) {
  return jspb.Message.setProto3BooleanField(this, 9, value);
};


/**
 * optional TurnDecision turn_decision = 10;
 * @return {?proto.ondewo.s2t.TurnDecision}
 */
proto.ondewo.s2t.TranscribeStreamResponse.prototype.getTurnDecision = function() {
  return /** @type{?proto.ondewo.s2t.TurnDecision} */ (
    jspb.Message.getWrapperField(this, proto.ondewo.s2t.TurnDecision, 10));
};


/**
 * @param {?proto.ondewo.s2t.TurnDecision|undefined} value
 * @return {!proto.ondewo.s2t.TranscribeStreamResponse} returns this
*/
proto.ondewo.s2t.TranscribeStreamResponse.prototype.setTurnDecision = function(value) {
  return jspb.Message.setWrapperField(this, 10, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.ondewo.s2t.TranscribeStreamResponse} returns this
 */
proto.ondewo.s2t.TranscribeStreamResponse.prototype.clearTurnDecision = function() {
  return this.setTurnDecision(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.TranscribeStreamResponse.prototype.hasTurnDecision = function() {
  return jspb.Message.getField(this, 10) != null;
};


/**
 * optional ProcessingMetrics processing_metrics = 11;
 * @return {?proto.ondewo.s2t.ProcessingMetrics}
 */
proto.ondewo.s2t.TranscribeStreamResponse.prototype.getProcessingMetrics = function() {
  return /** @type{?proto.ondewo.s2t.ProcessingMetrics} */ (
    jspb.Message.getWrapperField(this, proto.ondewo.s2t.ProcessingMetrics, 11));
};


/**
 * @param {?proto.ondewo.s2t.ProcessingMetrics|undefined} value
 * @return {!proto.ondewo.s2t.TranscribeStreamResponse} returns this
*/
proto.ondewo.s2t.TranscribeStreamResponse.prototype.setProcessingMetrics = function(value) {
  return jspb.Message.setWrapperField(this, 11, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.ondewo.s2t.TranscribeStreamResponse} returns this
 */
proto.ondewo.s2t.TranscribeStreamResponse.prototype.clearProcessingMetrics = function() {
  return this.setProcessingMetrics(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.TranscribeStreamResponse.prototype.hasProcessingMetrics = function() {
  return jspb.Message.getField(this, 11) != null;
};


/**
 * optional TranscribeRequestConfig config = 8;
 * @return {?proto.ondewo.s2t.TranscribeRequestConfig}
 */
proto.ondewo.s2t.TranscribeStreamResponse.prototype.getConfig = function() {
  return /** @type{?proto.ondewo.s2t.TranscribeRequestConfig} */ (
    jspb.Message.getWrapperField(this, proto.ondewo.s2t.TranscribeRequestConfig, 8));
};


/**
 * @param {?proto.ondewo.s2t.TranscribeRequestConfig|undefined} value
 * @return {!proto.ondewo.s2t.TranscribeStreamResponse} returns this
*/
proto.ondewo.s2t.TranscribeStreamResponse.prototype.setConfig = function(value) {
  return jspb.Message.setOneofWrapperField(this, 8, proto.ondewo.s2t.TranscribeStreamResponse.oneofGroups_[0], value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.ondewo.s2t.TranscribeStreamResponse} returns this
 */
proto.ondewo.s2t.TranscribeStreamResponse.prototype.clearConfig = function() {
  return this.setConfig(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.TranscribeStreamResponse.prototype.hasConfig = function() {
  return jspb.Message.getField(this, 8) != null;
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.ondewo.s2t.TurnDecision.prototype.toObject = function(opt_includeInstance) {
  return proto.ondewo.s2t.TurnDecision.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.ondewo.s2t.TurnDecision} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.TurnDecision.toObject = function(includeInstance, msg) {
  var f, obj = {
outcome: jspb.Message.getFieldWithDefault(msg, 1, 0),
turnDetector: jspb.Message.getFieldWithDefault(msg, 2, 0),
endOfTurnProbability: (f = jspb.Message.getOptionalFloatingPointField(msg, 3)) == null ? undefined : f,
endOfTurnProbabilityThreshold: (f = jspb.Message.getOptionalFloatingPointField(msg, 4)) == null ? undefined : f,
silenceSeconds: jspb.Message.getFloatingPointFieldWithDefault(msg, 5, 0.0)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.ondewo.s2t.TurnDecision}
 */
proto.ondewo.s2t.TurnDecision.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.ondewo.s2t.TurnDecision;
  return proto.ondewo.s2t.TurnDecision.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.ondewo.s2t.TurnDecision} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.ondewo.s2t.TurnDecision}
 */
proto.ondewo.s2t.TurnDecision.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {!proto.ondewo.s2t.TurnDecision.Outcome} */ (reader.readEnum());
      msg.setOutcome(value);
      break;
    case 2:
      var value = /** @type {!proto.ondewo.s2t.TurnDecision.TurnDetector} */ (reader.readEnum());
      msg.setTurnDetector(value);
      break;
    case 3:
      var value = /** @type {number} */ (reader.readFloat());
      msg.setEndOfTurnProbability(value);
      break;
    case 4:
      var value = /** @type {number} */ (reader.readFloat());
      msg.setEndOfTurnProbabilityThreshold(value);
      break;
    case 5:
      var value = /** @type {number} */ (reader.readFloat());
      msg.setSilenceSeconds(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.ondewo.s2t.TurnDecision.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.ondewo.s2t.TurnDecision.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.ondewo.s2t.TurnDecision} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.TurnDecision.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getOutcome();
  if (f !== 0.0) {
    writer.writeEnum(
      1,
      f
    );
  }
  f = message.getTurnDetector();
  if (f !== 0.0) {
    writer.writeEnum(
      2,
      f
    );
  }
  f = /** @type {number} */ (jspb.Message.getField(message, 3));
  if (f != null) {
    writer.writeFloat(
      3,
      f
    );
  }
  f = /** @type {number} */ (jspb.Message.getField(message, 4));
  if (f != null) {
    writer.writeFloat(
      4,
      f
    );
  }
  f = message.getSilenceSeconds();
  if (f !== 0.0) {
    writer.writeFloat(
      5,
      f
    );
  }
};


/**
 * @enum {number}
 */
proto.ondewo.s2t.TurnDecision.Outcome = {
  OUTCOME_UNSPECIFIED: 0,
  OUTCOME_NOT_FINISHED: 1,
  OUTCOME_NO_VERDICT: 2,
  OUTCOME_DICTATION_GUARD: 3,
  OUTCOME_HOLD_UNCERTAIN: 4,
  OUTCOME_HOLD_MIN_DELAY: 5,
  OUTCOME_FINISHED: 6,
  OUTCOME_HOLD_ELAPSED: 7,
  OUTCOME_SILENCE_LIMIT: 8,
  OUTCOME_END_OF_SPEECH: 9,
  OUTCOME_MAX_UTTERANCE_DURATION: 10,
  OUTCOME_END_OF_STREAM: 11
};

/**
 * @enum {number}
 */
proto.ondewo.s2t.TurnDecision.TurnDetector = {
  TURN_DETECTOR_UNSPECIFIED: 0,
  TURN_DETECTOR_CHAT_LLM: 1,
  TURN_DETECTOR_END_OF_UTTERANCE_LLM: 2,
  TURN_DETECTOR_ONDEWO_DE: 3,
  TURN_DETECTOR_ONDEWO_DE_FUSION: 4,
  TURN_DETECTOR_PIPECAT_SMART_TURN: 5
};

/**
 * optional Outcome outcome = 1;
 * @return {!proto.ondewo.s2t.TurnDecision.Outcome}
 */
proto.ondewo.s2t.TurnDecision.prototype.getOutcome = function() {
  return /** @type {!proto.ondewo.s2t.TurnDecision.Outcome} */ (jspb.Message.getFieldWithDefault(this, 1, 0));
};


/**
 * @param {!proto.ondewo.s2t.TurnDecision.Outcome} value
 * @return {!proto.ondewo.s2t.TurnDecision} returns this
 */
proto.ondewo.s2t.TurnDecision.prototype.setOutcome = function(value) {
  return jspb.Message.setProto3EnumField(this, 1, value);
};


/**
 * optional TurnDetector turn_detector = 2;
 * @return {!proto.ondewo.s2t.TurnDecision.TurnDetector}
 */
proto.ondewo.s2t.TurnDecision.prototype.getTurnDetector = function() {
  return /** @type {!proto.ondewo.s2t.TurnDecision.TurnDetector} */ (jspb.Message.getFieldWithDefault(this, 2, 0));
};


/**
 * @param {!proto.ondewo.s2t.TurnDecision.TurnDetector} value
 * @return {!proto.ondewo.s2t.TurnDecision} returns this
 */
proto.ondewo.s2t.TurnDecision.prototype.setTurnDetector = function(value) {
  return jspb.Message.setProto3EnumField(this, 2, value);
};


/**
 * optional float end_of_turn_probability = 3;
 * @return {number}
 */
proto.ondewo.s2t.TurnDecision.prototype.getEndOfTurnProbability = function() {
  return /** @type {number} */ (jspb.Message.getFloatingPointFieldWithDefault(this, 3, 0.0));
};


/**
 * @param {number} value
 * @return {!proto.ondewo.s2t.TurnDecision} returns this
 */
proto.ondewo.s2t.TurnDecision.prototype.setEndOfTurnProbability = function(value) {
  return jspb.Message.setField(this, 3, value);
};


/**
 * Clears the field making it undefined.
 * @return {!proto.ondewo.s2t.TurnDecision} returns this
 */
proto.ondewo.s2t.TurnDecision.prototype.clearEndOfTurnProbability = function() {
  return jspb.Message.setField(this, 3, undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.TurnDecision.prototype.hasEndOfTurnProbability = function() {
  return jspb.Message.getField(this, 3) != null;
};


/**
 * optional float end_of_turn_probability_threshold = 4;
 * @return {number}
 */
proto.ondewo.s2t.TurnDecision.prototype.getEndOfTurnProbabilityThreshold = function() {
  return /** @type {number} */ (jspb.Message.getFloatingPointFieldWithDefault(this, 4, 0.0));
};


/**
 * @param {number} value
 * @return {!proto.ondewo.s2t.TurnDecision} returns this
 */
proto.ondewo.s2t.TurnDecision.prototype.setEndOfTurnProbabilityThreshold = function(value) {
  return jspb.Message.setField(this, 4, value);
};


/**
 * Clears the field making it undefined.
 * @return {!proto.ondewo.s2t.TurnDecision} returns this
 */
proto.ondewo.s2t.TurnDecision.prototype.clearEndOfTurnProbabilityThreshold = function() {
  return jspb.Message.setField(this, 4, undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.TurnDecision.prototype.hasEndOfTurnProbabilityThreshold = function() {
  return jspb.Message.getField(this, 4) != null;
};


/**
 * optional float silence_seconds = 5;
 * @return {number}
 */
proto.ondewo.s2t.TurnDecision.prototype.getSilenceSeconds = function() {
  return /** @type {number} */ (jspb.Message.getFloatingPointFieldWithDefault(this, 5, 0.0));
};


/**
 * @param {number} value
 * @return {!proto.ondewo.s2t.TurnDecision} returns this
 */
proto.ondewo.s2t.TurnDecision.prototype.setSilenceSeconds = function(value) {
  return jspb.Message.setProto3FloatField(this, 5, value);
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.ondewo.s2t.TranscribeFileRequest.prototype.toObject = function(opt_includeInstance) {
  return proto.ondewo.s2t.TranscribeFileRequest.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.ondewo.s2t.TranscribeFileRequest} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.TranscribeFileRequest.toObject = function(includeInstance, msg) {
  var f, obj = {
audioFile: msg.getAudioFile_asB64(),
config: (f = msg.getConfig()) && proto.ondewo.s2t.TranscribeRequestConfig.toObject(includeInstance, f)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.ondewo.s2t.TranscribeFileRequest}
 */
proto.ondewo.s2t.TranscribeFileRequest.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.ondewo.s2t.TranscribeFileRequest;
  return proto.ondewo.s2t.TranscribeFileRequest.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.ondewo.s2t.TranscribeFileRequest} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.ondewo.s2t.TranscribeFileRequest}
 */
proto.ondewo.s2t.TranscribeFileRequest.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {!Uint8Array} */ (reader.readBytes());
      msg.setAudioFile(value);
      break;
    case 2:
      var value = new proto.ondewo.s2t.TranscribeRequestConfig;
      reader.readMessage(value,proto.ondewo.s2t.TranscribeRequestConfig.deserializeBinaryFromReader);
      msg.setConfig(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.ondewo.s2t.TranscribeFileRequest.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.ondewo.s2t.TranscribeFileRequest.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.ondewo.s2t.TranscribeFileRequest} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.TranscribeFileRequest.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getAudioFile_asU8();
  if (f.length > 0) {
    writer.writeBytes(
      1,
      f
    );
  }
  f = message.getConfig();
  if (f != null) {
    writer.writeMessage(
      2,
      f,
      proto.ondewo.s2t.TranscribeRequestConfig.serializeBinaryToWriter
    );
  }
};


/**
 * optional bytes audio_file = 1;
 * @return {!(string|Uint8Array)}
 */
proto.ondewo.s2t.TranscribeFileRequest.prototype.getAudioFile = function() {
  return /** @type {!(string|Uint8Array)} */ (jspb.Message.getFieldWithDefault(this, 1, ""));
};


/**
 * optional bytes audio_file = 1;
 * This is a type-conversion wrapper around `getAudioFile()`
 * @return {string}
 */
proto.ondewo.s2t.TranscribeFileRequest.prototype.getAudioFile_asB64 = function() {
  return /** @type {string} */ (jspb.Message.bytesAsB64(
      this.getAudioFile()));
};


/**
 * optional bytes audio_file = 1;
 * Note that Uint8Array is not supported on all browsers.
 * @see http://caniuse.com/Uint8Array
 * This is a type-conversion wrapper around `getAudioFile()`
 * @return {!Uint8Array}
 */
proto.ondewo.s2t.TranscribeFileRequest.prototype.getAudioFile_asU8 = function() {
  return /** @type {!Uint8Array} */ (jspb.Message.bytesAsU8(
      this.getAudioFile()));
};


/**
 * @param {!(string|Uint8Array)} value
 * @return {!proto.ondewo.s2t.TranscribeFileRequest} returns this
 */
proto.ondewo.s2t.TranscribeFileRequest.prototype.setAudioFile = function(value) {
  return jspb.Message.setProto3BytesField(this, 1, value);
};


/**
 * optional TranscribeRequestConfig config = 2;
 * @return {?proto.ondewo.s2t.TranscribeRequestConfig}
 */
proto.ondewo.s2t.TranscribeFileRequest.prototype.getConfig = function() {
  return /** @type{?proto.ondewo.s2t.TranscribeRequestConfig} */ (
    jspb.Message.getWrapperField(this, proto.ondewo.s2t.TranscribeRequestConfig, 2));
};


/**
 * @param {?proto.ondewo.s2t.TranscribeRequestConfig|undefined} value
 * @return {!proto.ondewo.s2t.TranscribeFileRequest} returns this
*/
proto.ondewo.s2t.TranscribeFileRequest.prototype.setConfig = function(value) {
  return jspb.Message.setWrapperField(this, 2, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.ondewo.s2t.TranscribeFileRequest} returns this
 */
proto.ondewo.s2t.TranscribeFileRequest.prototype.clearConfig = function() {
  return this.setConfig(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.TranscribeFileRequest.prototype.hasConfig = function() {
  return jspb.Message.getField(this, 2) != null;
};



/**
 * List of repeated fields within this message type.
 * @private {!Array<number>}
 * @const
 */
proto.ondewo.s2t.TranscribeFileResponse.repeatedFields_ = [1];



if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.ondewo.s2t.TranscribeFileResponse.prototype.toObject = function(opt_includeInstance) {
  return proto.ondewo.s2t.TranscribeFileResponse.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.ondewo.s2t.TranscribeFileResponse} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.TranscribeFileResponse.toObject = function(includeInstance, msg) {
  var f, obj = {
transcriptionsList: jspb.Message.toObjectList(msg.getTranscriptionsList(),
    proto.ondewo.s2t.Transcription.toObject, includeInstance),
time: jspb.Message.getFloatingPointFieldWithDefault(msg, 2, 0.0),
audioUuid: jspb.Message.getFieldWithDefault(msg, 3, ""),
processingMetrics: (f = msg.getProcessingMetrics()) && proto.ondewo.s2t.ProcessingMetrics.toObject(includeInstance, f)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.ondewo.s2t.TranscribeFileResponse}
 */
proto.ondewo.s2t.TranscribeFileResponse.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.ondewo.s2t.TranscribeFileResponse;
  return proto.ondewo.s2t.TranscribeFileResponse.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.ondewo.s2t.TranscribeFileResponse} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.ondewo.s2t.TranscribeFileResponse}
 */
proto.ondewo.s2t.TranscribeFileResponse.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new proto.ondewo.s2t.Transcription;
      reader.readMessage(value,proto.ondewo.s2t.Transcription.deserializeBinaryFromReader);
      msg.addTranscriptions(value);
      break;
    case 2:
      var value = /** @type {number} */ (reader.readFloat());
      msg.setTime(value);
      break;
    case 3:
      var value = /** @type {string} */ (reader.readString());
      msg.setAudioUuid(value);
      break;
    case 4:
      var value = new proto.ondewo.s2t.ProcessingMetrics;
      reader.readMessage(value,proto.ondewo.s2t.ProcessingMetrics.deserializeBinaryFromReader);
      msg.setProcessingMetrics(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.ondewo.s2t.TranscribeFileResponse.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.ondewo.s2t.TranscribeFileResponse.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.ondewo.s2t.TranscribeFileResponse} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.TranscribeFileResponse.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getTranscriptionsList();
  if (f.length > 0) {
    writer.writeRepeatedMessage(
      1,
      f,
      proto.ondewo.s2t.Transcription.serializeBinaryToWriter
    );
  }
  f = message.getTime();
  if (f !== 0.0) {
    writer.writeFloat(
      2,
      f
    );
  }
  f = message.getAudioUuid();
  if (f.length > 0) {
    writer.writeString(
      3,
      f
    );
  }
  f = message.getProcessingMetrics();
  if (f != null) {
    writer.writeMessage(
      4,
      f,
      proto.ondewo.s2t.ProcessingMetrics.serializeBinaryToWriter
    );
  }
};


/**
 * repeated Transcription transcriptions = 1;
 * @return {!Array<!proto.ondewo.s2t.Transcription>}
 */
proto.ondewo.s2t.TranscribeFileResponse.prototype.getTranscriptionsList = function() {
  return /** @type{!Array<!proto.ondewo.s2t.Transcription>} */ (
    jspb.Message.getRepeatedWrapperField(this, proto.ondewo.s2t.Transcription, 1));
};


/**
 * @param {!Array<!proto.ondewo.s2t.Transcription>} value
 * @return {!proto.ondewo.s2t.TranscribeFileResponse} returns this
*/
proto.ondewo.s2t.TranscribeFileResponse.prototype.setTranscriptionsList = function(value) {
  return jspb.Message.setRepeatedWrapperField(this, 1, value);
};


/**
 * @param {!proto.ondewo.s2t.Transcription=} opt_value
 * @param {number=} opt_index
 * @return {!proto.ondewo.s2t.Transcription}
 */
proto.ondewo.s2t.TranscribeFileResponse.prototype.addTranscriptions = function(opt_value, opt_index) {
  return jspb.Message.addToRepeatedWrapperField(this, 1, opt_value, proto.ondewo.s2t.Transcription, opt_index);
};


/**
 * Clears the list making it empty but non-null.
 * @return {!proto.ondewo.s2t.TranscribeFileResponse} returns this
 */
proto.ondewo.s2t.TranscribeFileResponse.prototype.clearTranscriptionsList = function() {
  return this.setTranscriptionsList([]);
};


/**
 * optional float time = 2;
 * @return {number}
 */
proto.ondewo.s2t.TranscribeFileResponse.prototype.getTime = function() {
  return /** @type {number} */ (jspb.Message.getFloatingPointFieldWithDefault(this, 2, 0.0));
};


/**
 * @param {number} value
 * @return {!proto.ondewo.s2t.TranscribeFileResponse} returns this
 */
proto.ondewo.s2t.TranscribeFileResponse.prototype.setTime = function(value) {
  return jspb.Message.setProto3FloatField(this, 2, value);
};


/**
 * optional string audio_uuid = 3;
 * @return {string}
 */
proto.ondewo.s2t.TranscribeFileResponse.prototype.getAudioUuid = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 3, ""));
};


/**
 * @param {string} value
 * @return {!proto.ondewo.s2t.TranscribeFileResponse} returns this
 */
proto.ondewo.s2t.TranscribeFileResponse.prototype.setAudioUuid = function(value) {
  return jspb.Message.setProto3StringField(this, 3, value);
};


/**
 * optional ProcessingMetrics processing_metrics = 4;
 * @return {?proto.ondewo.s2t.ProcessingMetrics}
 */
proto.ondewo.s2t.TranscribeFileResponse.prototype.getProcessingMetrics = function() {
  return /** @type{?proto.ondewo.s2t.ProcessingMetrics} */ (
    jspb.Message.getWrapperField(this, proto.ondewo.s2t.ProcessingMetrics, 4));
};


/**
 * @param {?proto.ondewo.s2t.ProcessingMetrics|undefined} value
 * @return {!proto.ondewo.s2t.TranscribeFileResponse} returns this
*/
proto.ondewo.s2t.TranscribeFileResponse.prototype.setProcessingMetrics = function(value) {
  return jspb.Message.setWrapperField(this, 4, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.ondewo.s2t.TranscribeFileResponse} returns this
 */
proto.ondewo.s2t.TranscribeFileResponse.prototype.clearProcessingMetrics = function() {
  return this.setProcessingMetrics(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.TranscribeFileResponse.prototype.hasProcessingMetrics = function() {
  return jspb.Message.getField(this, 4) != null;
};



/**
 * List of repeated fields within this message type.
 * @private {!Array<number>}
 * @const
 */
proto.ondewo.s2t.ProcessingMetrics.repeatedFields_ = [1];



if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.ondewo.s2t.ProcessingMetrics.prototype.toObject = function(opt_includeInstance) {
  return proto.ondewo.s2t.ProcessingMetrics.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.ondewo.s2t.ProcessingMetrics} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.ProcessingMetrics.toObject = function(includeInstance, msg) {
  var f, obj = {
stepsList: jspb.Message.toObjectList(msg.getStepsList(),
    proto.ondewo.s2t.ProcessingStep.toObject, includeInstance),
droppedSteps: jspb.Message.getFieldWithDefault(msg, 2, 0),
audioReceivedSeconds: jspb.Message.getFloatingPointFieldWithDefault(msg, 3, 0.0),
elapsedSeconds: jspb.Message.getFloatingPointFieldWithDefault(msg, 4, 0.0)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.ondewo.s2t.ProcessingMetrics}
 */
proto.ondewo.s2t.ProcessingMetrics.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.ondewo.s2t.ProcessingMetrics;
  return proto.ondewo.s2t.ProcessingMetrics.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.ondewo.s2t.ProcessingMetrics} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.ondewo.s2t.ProcessingMetrics}
 */
proto.ondewo.s2t.ProcessingMetrics.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new proto.ondewo.s2t.ProcessingStep;
      reader.readMessage(value,proto.ondewo.s2t.ProcessingStep.deserializeBinaryFromReader);
      msg.addSteps(value);
      break;
    case 2:
      var value = /** @type {number} */ (reader.readInt32());
      msg.setDroppedSteps(value);
      break;
    case 3:
      var value = /** @type {number} */ (reader.readDouble());
      msg.setAudioReceivedSeconds(value);
      break;
    case 4:
      var value = /** @type {number} */ (reader.readDouble());
      msg.setElapsedSeconds(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.ondewo.s2t.ProcessingMetrics.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.ondewo.s2t.ProcessingMetrics.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.ondewo.s2t.ProcessingMetrics} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.ProcessingMetrics.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getStepsList();
  if (f.length > 0) {
    writer.writeRepeatedMessage(
      1,
      f,
      proto.ondewo.s2t.ProcessingStep.serializeBinaryToWriter
    );
  }
  f = message.getDroppedSteps();
  if (f !== 0) {
    writer.writeInt32(
      2,
      f
    );
  }
  f = message.getAudioReceivedSeconds();
  if (f !== 0.0) {
    writer.writeDouble(
      3,
      f
    );
  }
  f = message.getElapsedSeconds();
  if (f !== 0.0) {
    writer.writeDouble(
      4,
      f
    );
  }
};


/**
 * repeated ProcessingStep steps = 1;
 * @return {!Array<!proto.ondewo.s2t.ProcessingStep>}
 */
proto.ondewo.s2t.ProcessingMetrics.prototype.getStepsList = function() {
  return /** @type{!Array<!proto.ondewo.s2t.ProcessingStep>} */ (
    jspb.Message.getRepeatedWrapperField(this, proto.ondewo.s2t.ProcessingStep, 1));
};


/**
 * @param {!Array<!proto.ondewo.s2t.ProcessingStep>} value
 * @return {!proto.ondewo.s2t.ProcessingMetrics} returns this
*/
proto.ondewo.s2t.ProcessingMetrics.prototype.setStepsList = function(value) {
  return jspb.Message.setRepeatedWrapperField(this, 1, value);
};


/**
 * @param {!proto.ondewo.s2t.ProcessingStep=} opt_value
 * @param {number=} opt_index
 * @return {!proto.ondewo.s2t.ProcessingStep}
 */
proto.ondewo.s2t.ProcessingMetrics.prototype.addSteps = function(opt_value, opt_index) {
  return jspb.Message.addToRepeatedWrapperField(this, 1, opt_value, proto.ondewo.s2t.ProcessingStep, opt_index);
};


/**
 * Clears the list making it empty but non-null.
 * @return {!proto.ondewo.s2t.ProcessingMetrics} returns this
 */
proto.ondewo.s2t.ProcessingMetrics.prototype.clearStepsList = function() {
  return this.setStepsList([]);
};


/**
 * optional int32 dropped_steps = 2;
 * @return {number}
 */
proto.ondewo.s2t.ProcessingMetrics.prototype.getDroppedSteps = function() {
  return /** @type {number} */ (jspb.Message.getFieldWithDefault(this, 2, 0));
};


/**
 * @param {number} value
 * @return {!proto.ondewo.s2t.ProcessingMetrics} returns this
 */
proto.ondewo.s2t.ProcessingMetrics.prototype.setDroppedSteps = function(value) {
  return jspb.Message.setProto3IntField(this, 2, value);
};


/**
 * optional double audio_received_seconds = 3;
 * @return {number}
 */
proto.ondewo.s2t.ProcessingMetrics.prototype.getAudioReceivedSeconds = function() {
  return /** @type {number} */ (jspb.Message.getFloatingPointFieldWithDefault(this, 3, 0.0));
};


/**
 * @param {number} value
 * @return {!proto.ondewo.s2t.ProcessingMetrics} returns this
 */
proto.ondewo.s2t.ProcessingMetrics.prototype.setAudioReceivedSeconds = function(value) {
  return jspb.Message.setProto3FloatField(this, 3, value);
};


/**
 * optional double elapsed_seconds = 4;
 * @return {number}
 */
proto.ondewo.s2t.ProcessingMetrics.prototype.getElapsedSeconds = function() {
  return /** @type {number} */ (jspb.Message.getFloatingPointFieldWithDefault(this, 4, 0.0));
};


/**
 * @param {number} value
 * @return {!proto.ondewo.s2t.ProcessingMetrics} returns this
 */
proto.ondewo.s2t.ProcessingMetrics.prototype.setElapsedSeconds = function(value) {
  return jspb.Message.setProto3FloatField(this, 4, value);
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.ondewo.s2t.ProcessingStep.prototype.toObject = function(opt_includeInstance) {
  return proto.ondewo.s2t.ProcessingStep.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.ondewo.s2t.ProcessingStep} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.ProcessingStep.toObject = function(includeInstance, msg) {
  var f, obj = {
component: jspb.Message.getFieldWithDefault(msg, 1, ""),
step: jspb.Message.getFieldWithDefault(msg, 2, ""),
streamTimeSeconds: jspb.Message.getFloatingPointFieldWithDefault(msg, 3, 0.0),
startSeconds: jspb.Message.getFloatingPointFieldWithDefault(msg, 4, 0.0),
durationMs: jspb.Message.getFloatingPointFieldWithDefault(msg, 5, 0.0),
score: (f = jspb.Message.getOptionalFloatingPointField(msg, 6)) == null ? undefined : f,
threshold: (f = jspb.Message.getOptionalFloatingPointField(msg, 7)) == null ? undefined : f,
decision: jspb.Message.getFieldWithDefault(msg, 8, ""),
detailsMap: (f = msg.getDetailsMap()) ? f.toObject(includeInstance, undefined) : []
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.ondewo.s2t.ProcessingStep}
 */
proto.ondewo.s2t.ProcessingStep.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.ondewo.s2t.ProcessingStep;
  return proto.ondewo.s2t.ProcessingStep.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.ondewo.s2t.ProcessingStep} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.ondewo.s2t.ProcessingStep}
 */
proto.ondewo.s2t.ProcessingStep.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {string} */ (reader.readString());
      msg.setComponent(value);
      break;
    case 2:
      var value = /** @type {string} */ (reader.readString());
      msg.setStep(value);
      break;
    case 3:
      var value = /** @type {number} */ (reader.readDouble());
      msg.setStreamTimeSeconds(value);
      break;
    case 4:
      var value = /** @type {number} */ (reader.readDouble());
      msg.setStartSeconds(value);
      break;
    case 5:
      var value = /** @type {number} */ (reader.readDouble());
      msg.setDurationMs(value);
      break;
    case 6:
      var value = /** @type {number} */ (reader.readDouble());
      msg.setScore(value);
      break;
    case 7:
      var value = /** @type {number} */ (reader.readDouble());
      msg.setThreshold(value);
      break;
    case 8:
      var value = /** @type {string} */ (reader.readString());
      msg.setDecision(value);
      break;
    case 9:
      var value = msg.getDetailsMap();
      reader.readMessage(value, function(message, reader) {
        jspb.Map.deserializeBinary(message, reader, jspb.BinaryReader.prototype.readString, jspb.BinaryReader.prototype.readString, null, "", "");
         });
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.ondewo.s2t.ProcessingStep.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.ondewo.s2t.ProcessingStep.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.ondewo.s2t.ProcessingStep} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.ProcessingStep.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getComponent();
  if (f.length > 0) {
    writer.writeString(
      1,
      f
    );
  }
  f = message.getStep();
  if (f.length > 0) {
    writer.writeString(
      2,
      f
    );
  }
  f = message.getStreamTimeSeconds();
  if (f !== 0.0) {
    writer.writeDouble(
      3,
      f
    );
  }
  f = message.getStartSeconds();
  if (f !== 0.0) {
    writer.writeDouble(
      4,
      f
    );
  }
  f = message.getDurationMs();
  if (f !== 0.0) {
    writer.writeDouble(
      5,
      f
    );
  }
  f = /** @type {number} */ (jspb.Message.getField(message, 6));
  if (f != null) {
    writer.writeDouble(
      6,
      f
    );
  }
  f = /** @type {number} */ (jspb.Message.getField(message, 7));
  if (f != null) {
    writer.writeDouble(
      7,
      f
    );
  }
  f = message.getDecision();
  if (f.length > 0) {
    writer.writeString(
      8,
      f
    );
  }
  f = message.getDetailsMap(true);
  if (f && f.getLength() > 0) {
    f.serializeBinary(9, writer, jspb.BinaryWriter.prototype.writeString, jspb.BinaryWriter.prototype.writeString);
  }
};


/**
 * optional string component = 1;
 * @return {string}
 */
proto.ondewo.s2t.ProcessingStep.prototype.getComponent = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 1, ""));
};


/**
 * @param {string} value
 * @return {!proto.ondewo.s2t.ProcessingStep} returns this
 */
proto.ondewo.s2t.ProcessingStep.prototype.setComponent = function(value) {
  return jspb.Message.setProto3StringField(this, 1, value);
};


/**
 * optional string step = 2;
 * @return {string}
 */
proto.ondewo.s2t.ProcessingStep.prototype.getStep = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 2, ""));
};


/**
 * @param {string} value
 * @return {!proto.ondewo.s2t.ProcessingStep} returns this
 */
proto.ondewo.s2t.ProcessingStep.prototype.setStep = function(value) {
  return jspb.Message.setProto3StringField(this, 2, value);
};


/**
 * optional double stream_time_seconds = 3;
 * @return {number}
 */
proto.ondewo.s2t.ProcessingStep.prototype.getStreamTimeSeconds = function() {
  return /** @type {number} */ (jspb.Message.getFloatingPointFieldWithDefault(this, 3, 0.0));
};


/**
 * @param {number} value
 * @return {!proto.ondewo.s2t.ProcessingStep} returns this
 */
proto.ondewo.s2t.ProcessingStep.prototype.setStreamTimeSeconds = function(value) {
  return jspb.Message.setProto3FloatField(this, 3, value);
};


/**
 * optional double start_seconds = 4;
 * @return {number}
 */
proto.ondewo.s2t.ProcessingStep.prototype.getStartSeconds = function() {
  return /** @type {number} */ (jspb.Message.getFloatingPointFieldWithDefault(this, 4, 0.0));
};


/**
 * @param {number} value
 * @return {!proto.ondewo.s2t.ProcessingStep} returns this
 */
proto.ondewo.s2t.ProcessingStep.prototype.setStartSeconds = function(value) {
  return jspb.Message.setProto3FloatField(this, 4, value);
};


/**
 * optional double duration_ms = 5;
 * @return {number}
 */
proto.ondewo.s2t.ProcessingStep.prototype.getDurationMs = function() {
  return /** @type {number} */ (jspb.Message.getFloatingPointFieldWithDefault(this, 5, 0.0));
};


/**
 * @param {number} value
 * @return {!proto.ondewo.s2t.ProcessingStep} returns this
 */
proto.ondewo.s2t.ProcessingStep.prototype.setDurationMs = function(value) {
  return jspb.Message.setProto3FloatField(this, 5, value);
};


/**
 * optional double score = 6;
 * @return {number}
 */
proto.ondewo.s2t.ProcessingStep.prototype.getScore = function() {
  return /** @type {number} */ (jspb.Message.getFloatingPointFieldWithDefault(this, 6, 0.0));
};


/**
 * @param {number} value
 * @return {!proto.ondewo.s2t.ProcessingStep} returns this
 */
proto.ondewo.s2t.ProcessingStep.prototype.setScore = function(value) {
  return jspb.Message.setField(this, 6, value);
};


/**
 * Clears the field making it undefined.
 * @return {!proto.ondewo.s2t.ProcessingStep} returns this
 */
proto.ondewo.s2t.ProcessingStep.prototype.clearScore = function() {
  return jspb.Message.setField(this, 6, undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.ProcessingStep.prototype.hasScore = function() {
  return jspb.Message.getField(this, 6) != null;
};


/**
 * optional double threshold = 7;
 * @return {number}
 */
proto.ondewo.s2t.ProcessingStep.prototype.getThreshold = function() {
  return /** @type {number} */ (jspb.Message.getFloatingPointFieldWithDefault(this, 7, 0.0));
};


/**
 * @param {number} value
 * @return {!proto.ondewo.s2t.ProcessingStep} returns this
 */
proto.ondewo.s2t.ProcessingStep.prototype.setThreshold = function(value) {
  return jspb.Message.setField(this, 7, value);
};


/**
 * Clears the field making it undefined.
 * @return {!proto.ondewo.s2t.ProcessingStep} returns this
 */
proto.ondewo.s2t.ProcessingStep.prototype.clearThreshold = function() {
  return jspb.Message.setField(this, 7, undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.ProcessingStep.prototype.hasThreshold = function() {
  return jspb.Message.getField(this, 7) != null;
};


/**
 * optional string decision = 8;
 * @return {string}
 */
proto.ondewo.s2t.ProcessingStep.prototype.getDecision = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 8, ""));
};


/**
 * @param {string} value
 * @return {!proto.ondewo.s2t.ProcessingStep} returns this
 */
proto.ondewo.s2t.ProcessingStep.prototype.setDecision = function(value) {
  return jspb.Message.setProto3StringField(this, 8, value);
};


/**
 * map<string, string> details = 9;
 * @param {boolean=} opt_noLazyCreate Do not create the map if
 * empty, instead returning `undefined`
 * @return {!jspb.Map<string,string>}
 */
proto.ondewo.s2t.ProcessingStep.prototype.getDetailsMap = function(opt_noLazyCreate) {
  return /** @type {!jspb.Map<string,string>} */ (
      jspb.Message.getMapField(this, 9, opt_noLazyCreate,
      null));
};


/**
 * Clears values from the map. The map will be non-null.
 * @return {!proto.ondewo.s2t.ProcessingStep} returns this
 */
proto.ondewo.s2t.ProcessingStep.prototype.clearDetailsMap = function() {
  this.getDetailsMap().clear();
  return this;
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.ondewo.s2t.S2tPipelineId.prototype.toObject = function(opt_includeInstance) {
  return proto.ondewo.s2t.S2tPipelineId.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.ondewo.s2t.S2tPipelineId} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.S2tPipelineId.toObject = function(includeInstance, msg) {
  var f, obj = {
id: jspb.Message.getFieldWithDefault(msg, 1, "")
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.ondewo.s2t.S2tPipelineId}
 */
proto.ondewo.s2t.S2tPipelineId.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.ondewo.s2t.S2tPipelineId;
  return proto.ondewo.s2t.S2tPipelineId.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.ondewo.s2t.S2tPipelineId} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.ondewo.s2t.S2tPipelineId}
 */
proto.ondewo.s2t.S2tPipelineId.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {string} */ (reader.readString());
      msg.setId(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.ondewo.s2t.S2tPipelineId.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.ondewo.s2t.S2tPipelineId.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.ondewo.s2t.S2tPipelineId} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.S2tPipelineId.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getId();
  if (f.length > 0) {
    writer.writeString(
      1,
      f
    );
  }
};


/**
 * optional string id = 1;
 * @return {string}
 */
proto.ondewo.s2t.S2tPipelineId.prototype.getId = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 1, ""));
};


/**
 * @param {string} value
 * @return {!proto.ondewo.s2t.S2tPipelineId} returns this
 */
proto.ondewo.s2t.S2tPipelineId.prototype.setId = function(value) {
  return jspb.Message.setProto3StringField(this, 1, value);
};



/**
 * List of repeated fields within this message type.
 * @private {!Array<number>}
 * @const
 */
proto.ondewo.s2t.ListS2tPipelinesRequest.repeatedFields_ = [1,2,3];



if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.ondewo.s2t.ListS2tPipelinesRequest.prototype.toObject = function(opt_includeInstance) {
  return proto.ondewo.s2t.ListS2tPipelinesRequest.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.ondewo.s2t.ListS2tPipelinesRequest} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.ListS2tPipelinesRequest.toObject = function(includeInstance, msg) {
  var f, obj = {
languagesList: (f = jspb.Message.getRepeatedField(msg, 1)) == null ? undefined : f,
pipelineOwnersList: (f = jspb.Message.getRepeatedField(msg, 2)) == null ? undefined : f,
domainsList: (f = jspb.Message.getRepeatedField(msg, 3)) == null ? undefined : f,
registeredOnly: jspb.Message.getBooleanFieldWithDefault(msg, 4, false)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.ondewo.s2t.ListS2tPipelinesRequest}
 */
proto.ondewo.s2t.ListS2tPipelinesRequest.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.ondewo.s2t.ListS2tPipelinesRequest;
  return proto.ondewo.s2t.ListS2tPipelinesRequest.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.ondewo.s2t.ListS2tPipelinesRequest} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.ondewo.s2t.ListS2tPipelinesRequest}
 */
proto.ondewo.s2t.ListS2tPipelinesRequest.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {string} */ (reader.readString());
      msg.addLanguages(value);
      break;
    case 2:
      var value = /** @type {string} */ (reader.readString());
      msg.addPipelineOwners(value);
      break;
    case 3:
      var value = /** @type {string} */ (reader.readString());
      msg.addDomains(value);
      break;
    case 4:
      var value = /** @type {boolean} */ (reader.readBool());
      msg.setRegisteredOnly(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.ondewo.s2t.ListS2tPipelinesRequest.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.ondewo.s2t.ListS2tPipelinesRequest.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.ondewo.s2t.ListS2tPipelinesRequest} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.ListS2tPipelinesRequest.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getLanguagesList();
  if (f.length > 0) {
    writer.writeRepeatedString(
      1,
      f
    );
  }
  f = message.getPipelineOwnersList();
  if (f.length > 0) {
    writer.writeRepeatedString(
      2,
      f
    );
  }
  f = message.getDomainsList();
  if (f.length > 0) {
    writer.writeRepeatedString(
      3,
      f
    );
  }
  f = message.getRegisteredOnly();
  if (f) {
    writer.writeBool(
      4,
      f
    );
  }
};


/**
 * repeated string languages = 1;
 * @return {!Array<string>}
 */
proto.ondewo.s2t.ListS2tPipelinesRequest.prototype.getLanguagesList = function() {
  return /** @type {!Array<string>} */ (jspb.Message.getRepeatedField(this, 1));
};


/**
 * @param {!Array<string>} value
 * @return {!proto.ondewo.s2t.ListS2tPipelinesRequest} returns this
 */
proto.ondewo.s2t.ListS2tPipelinesRequest.prototype.setLanguagesList = function(value) {
  return jspb.Message.setField(this, 1, value || []);
};


/**
 * @param {string} value
 * @param {number=} opt_index
 * @return {!proto.ondewo.s2t.ListS2tPipelinesRequest} returns this
 */
proto.ondewo.s2t.ListS2tPipelinesRequest.prototype.addLanguages = function(value, opt_index) {
  return jspb.Message.addToRepeatedField(this, 1, value, opt_index);
};


/**
 * Clears the list making it empty but non-null.
 * @return {!proto.ondewo.s2t.ListS2tPipelinesRequest} returns this
 */
proto.ondewo.s2t.ListS2tPipelinesRequest.prototype.clearLanguagesList = function() {
  return this.setLanguagesList([]);
};


/**
 * repeated string pipeline_owners = 2;
 * @return {!Array<string>}
 */
proto.ondewo.s2t.ListS2tPipelinesRequest.prototype.getPipelineOwnersList = function() {
  return /** @type {!Array<string>} */ (jspb.Message.getRepeatedField(this, 2));
};


/**
 * @param {!Array<string>} value
 * @return {!proto.ondewo.s2t.ListS2tPipelinesRequest} returns this
 */
proto.ondewo.s2t.ListS2tPipelinesRequest.prototype.setPipelineOwnersList = function(value) {
  return jspb.Message.setField(this, 2, value || []);
};


/**
 * @param {string} value
 * @param {number=} opt_index
 * @return {!proto.ondewo.s2t.ListS2tPipelinesRequest} returns this
 */
proto.ondewo.s2t.ListS2tPipelinesRequest.prototype.addPipelineOwners = function(value, opt_index) {
  return jspb.Message.addToRepeatedField(this, 2, value, opt_index);
};


/**
 * Clears the list making it empty but non-null.
 * @return {!proto.ondewo.s2t.ListS2tPipelinesRequest} returns this
 */
proto.ondewo.s2t.ListS2tPipelinesRequest.prototype.clearPipelineOwnersList = function() {
  return this.setPipelineOwnersList([]);
};


/**
 * repeated string domains = 3;
 * @return {!Array<string>}
 */
proto.ondewo.s2t.ListS2tPipelinesRequest.prototype.getDomainsList = function() {
  return /** @type {!Array<string>} */ (jspb.Message.getRepeatedField(this, 3));
};


/**
 * @param {!Array<string>} value
 * @return {!proto.ondewo.s2t.ListS2tPipelinesRequest} returns this
 */
proto.ondewo.s2t.ListS2tPipelinesRequest.prototype.setDomainsList = function(value) {
  return jspb.Message.setField(this, 3, value || []);
};


/**
 * @param {string} value
 * @param {number=} opt_index
 * @return {!proto.ondewo.s2t.ListS2tPipelinesRequest} returns this
 */
proto.ondewo.s2t.ListS2tPipelinesRequest.prototype.addDomains = function(value, opt_index) {
  return jspb.Message.addToRepeatedField(this, 3, value, opt_index);
};


/**
 * Clears the list making it empty but non-null.
 * @return {!proto.ondewo.s2t.ListS2tPipelinesRequest} returns this
 */
proto.ondewo.s2t.ListS2tPipelinesRequest.prototype.clearDomainsList = function() {
  return this.setDomainsList([]);
};


/**
 * optional bool registered_only = 4;
 * @return {boolean}
 */
proto.ondewo.s2t.ListS2tPipelinesRequest.prototype.getRegisteredOnly = function() {
  return /** @type {boolean} */ (jspb.Message.getBooleanFieldWithDefault(this, 4, false));
};


/**
 * @param {boolean} value
 * @return {!proto.ondewo.s2t.ListS2tPipelinesRequest} returns this
 */
proto.ondewo.s2t.ListS2tPipelinesRequest.prototype.setRegisteredOnly = function(value) {
  return jspb.Message.setProto3BooleanField(this, 4, value);
};



/**
 * List of repeated fields within this message type.
 * @private {!Array<number>}
 * @const
 */
proto.ondewo.s2t.ListS2tPipelinesResponse.repeatedFields_ = [1];



if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.ondewo.s2t.ListS2tPipelinesResponse.prototype.toObject = function(opt_includeInstance) {
  return proto.ondewo.s2t.ListS2tPipelinesResponse.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.ondewo.s2t.ListS2tPipelinesResponse} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.ListS2tPipelinesResponse.toObject = function(includeInstance, msg) {
  var f, obj = {
pipelineConfigsList: jspb.Message.toObjectList(msg.getPipelineConfigsList(),
    proto.ondewo.s2t.Speech2TextConfig.toObject, includeInstance)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.ondewo.s2t.ListS2tPipelinesResponse}
 */
proto.ondewo.s2t.ListS2tPipelinesResponse.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.ondewo.s2t.ListS2tPipelinesResponse;
  return proto.ondewo.s2t.ListS2tPipelinesResponse.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.ondewo.s2t.ListS2tPipelinesResponse} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.ondewo.s2t.ListS2tPipelinesResponse}
 */
proto.ondewo.s2t.ListS2tPipelinesResponse.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new proto.ondewo.s2t.Speech2TextConfig;
      reader.readMessage(value,proto.ondewo.s2t.Speech2TextConfig.deserializeBinaryFromReader);
      msg.addPipelineConfigs(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.ondewo.s2t.ListS2tPipelinesResponse.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.ondewo.s2t.ListS2tPipelinesResponse.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.ondewo.s2t.ListS2tPipelinesResponse} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.ListS2tPipelinesResponse.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getPipelineConfigsList();
  if (f.length > 0) {
    writer.writeRepeatedMessage(
      1,
      f,
      proto.ondewo.s2t.Speech2TextConfig.serializeBinaryToWriter
    );
  }
};


/**
 * repeated Speech2TextConfig pipeline_configs = 1;
 * @return {!Array<!proto.ondewo.s2t.Speech2TextConfig>}
 */
proto.ondewo.s2t.ListS2tPipelinesResponse.prototype.getPipelineConfigsList = function() {
  return /** @type{!Array<!proto.ondewo.s2t.Speech2TextConfig>} */ (
    jspb.Message.getRepeatedWrapperField(this, proto.ondewo.s2t.Speech2TextConfig, 1));
};


/**
 * @param {!Array<!proto.ondewo.s2t.Speech2TextConfig>} value
 * @return {!proto.ondewo.s2t.ListS2tPipelinesResponse} returns this
*/
proto.ondewo.s2t.ListS2tPipelinesResponse.prototype.setPipelineConfigsList = function(value) {
  return jspb.Message.setRepeatedWrapperField(this, 1, value);
};


/**
 * @param {!proto.ondewo.s2t.Speech2TextConfig=} opt_value
 * @param {number=} opt_index
 * @return {!proto.ondewo.s2t.Speech2TextConfig}
 */
proto.ondewo.s2t.ListS2tPipelinesResponse.prototype.addPipelineConfigs = function(opt_value, opt_index) {
  return jspb.Message.addToRepeatedWrapperField(this, 1, opt_value, proto.ondewo.s2t.Speech2TextConfig, opt_index);
};


/**
 * Clears the list making it empty but non-null.
 * @return {!proto.ondewo.s2t.ListS2tPipelinesResponse} returns this
 */
proto.ondewo.s2t.ListS2tPipelinesResponse.prototype.clearPipelineConfigsList = function() {
  return this.setPipelineConfigsList([]);
};



/**
 * List of repeated fields within this message type.
 * @private {!Array<number>}
 * @const
 */
proto.ondewo.s2t.ListS2tLanguagesRequest.repeatedFields_ = [1,2];



if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.ondewo.s2t.ListS2tLanguagesRequest.prototype.toObject = function(opt_includeInstance) {
  return proto.ondewo.s2t.ListS2tLanguagesRequest.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.ondewo.s2t.ListS2tLanguagesRequest} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.ListS2tLanguagesRequest.toObject = function(includeInstance, msg) {
  var f, obj = {
domainsList: (f = jspb.Message.getRepeatedField(msg, 1)) == null ? undefined : f,
pipelineOwnersList: (f = jspb.Message.getRepeatedField(msg, 2)) == null ? undefined : f
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.ondewo.s2t.ListS2tLanguagesRequest}
 */
proto.ondewo.s2t.ListS2tLanguagesRequest.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.ondewo.s2t.ListS2tLanguagesRequest;
  return proto.ondewo.s2t.ListS2tLanguagesRequest.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.ondewo.s2t.ListS2tLanguagesRequest} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.ondewo.s2t.ListS2tLanguagesRequest}
 */
proto.ondewo.s2t.ListS2tLanguagesRequest.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {string} */ (reader.readString());
      msg.addDomains(value);
      break;
    case 2:
      var value = /** @type {string} */ (reader.readString());
      msg.addPipelineOwners(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.ondewo.s2t.ListS2tLanguagesRequest.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.ondewo.s2t.ListS2tLanguagesRequest.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.ondewo.s2t.ListS2tLanguagesRequest} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.ListS2tLanguagesRequest.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getDomainsList();
  if (f.length > 0) {
    writer.writeRepeatedString(
      1,
      f
    );
  }
  f = message.getPipelineOwnersList();
  if (f.length > 0) {
    writer.writeRepeatedString(
      2,
      f
    );
  }
};


/**
 * repeated string domains = 1;
 * @return {!Array<string>}
 */
proto.ondewo.s2t.ListS2tLanguagesRequest.prototype.getDomainsList = function() {
  return /** @type {!Array<string>} */ (jspb.Message.getRepeatedField(this, 1));
};


/**
 * @param {!Array<string>} value
 * @return {!proto.ondewo.s2t.ListS2tLanguagesRequest} returns this
 */
proto.ondewo.s2t.ListS2tLanguagesRequest.prototype.setDomainsList = function(value) {
  return jspb.Message.setField(this, 1, value || []);
};


/**
 * @param {string} value
 * @param {number=} opt_index
 * @return {!proto.ondewo.s2t.ListS2tLanguagesRequest} returns this
 */
proto.ondewo.s2t.ListS2tLanguagesRequest.prototype.addDomains = function(value, opt_index) {
  return jspb.Message.addToRepeatedField(this, 1, value, opt_index);
};


/**
 * Clears the list making it empty but non-null.
 * @return {!proto.ondewo.s2t.ListS2tLanguagesRequest} returns this
 */
proto.ondewo.s2t.ListS2tLanguagesRequest.prototype.clearDomainsList = function() {
  return this.setDomainsList([]);
};


/**
 * repeated string pipeline_owners = 2;
 * @return {!Array<string>}
 */
proto.ondewo.s2t.ListS2tLanguagesRequest.prototype.getPipelineOwnersList = function() {
  return /** @type {!Array<string>} */ (jspb.Message.getRepeatedField(this, 2));
};


/**
 * @param {!Array<string>} value
 * @return {!proto.ondewo.s2t.ListS2tLanguagesRequest} returns this
 */
proto.ondewo.s2t.ListS2tLanguagesRequest.prototype.setPipelineOwnersList = function(value) {
  return jspb.Message.setField(this, 2, value || []);
};


/**
 * @param {string} value
 * @param {number=} opt_index
 * @return {!proto.ondewo.s2t.ListS2tLanguagesRequest} returns this
 */
proto.ondewo.s2t.ListS2tLanguagesRequest.prototype.addPipelineOwners = function(value, opt_index) {
  return jspb.Message.addToRepeatedField(this, 2, value, opt_index);
};


/**
 * Clears the list making it empty but non-null.
 * @return {!proto.ondewo.s2t.ListS2tLanguagesRequest} returns this
 */
proto.ondewo.s2t.ListS2tLanguagesRequest.prototype.clearPipelineOwnersList = function() {
  return this.setPipelineOwnersList([]);
};



/**
 * List of repeated fields within this message type.
 * @private {!Array<number>}
 * @const
 */
proto.ondewo.s2t.ListS2tLanguagesResponse.repeatedFields_ = [1];



if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.ondewo.s2t.ListS2tLanguagesResponse.prototype.toObject = function(opt_includeInstance) {
  return proto.ondewo.s2t.ListS2tLanguagesResponse.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.ondewo.s2t.ListS2tLanguagesResponse} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.ListS2tLanguagesResponse.toObject = function(includeInstance, msg) {
  var f, obj = {
languagesList: (f = jspb.Message.getRepeatedField(msg, 1)) == null ? undefined : f
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.ondewo.s2t.ListS2tLanguagesResponse}
 */
proto.ondewo.s2t.ListS2tLanguagesResponse.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.ondewo.s2t.ListS2tLanguagesResponse;
  return proto.ondewo.s2t.ListS2tLanguagesResponse.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.ondewo.s2t.ListS2tLanguagesResponse} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.ondewo.s2t.ListS2tLanguagesResponse}
 */
proto.ondewo.s2t.ListS2tLanguagesResponse.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {string} */ (reader.readString());
      msg.addLanguages(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.ondewo.s2t.ListS2tLanguagesResponse.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.ondewo.s2t.ListS2tLanguagesResponse.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.ondewo.s2t.ListS2tLanguagesResponse} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.ListS2tLanguagesResponse.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getLanguagesList();
  if (f.length > 0) {
    writer.writeRepeatedString(
      1,
      f
    );
  }
};


/**
 * repeated string languages = 1;
 * @return {!Array<string>}
 */
proto.ondewo.s2t.ListS2tLanguagesResponse.prototype.getLanguagesList = function() {
  return /** @type {!Array<string>} */ (jspb.Message.getRepeatedField(this, 1));
};


/**
 * @param {!Array<string>} value
 * @return {!proto.ondewo.s2t.ListS2tLanguagesResponse} returns this
 */
proto.ondewo.s2t.ListS2tLanguagesResponse.prototype.setLanguagesList = function(value) {
  return jspb.Message.setField(this, 1, value || []);
};


/**
 * @param {string} value
 * @param {number=} opt_index
 * @return {!proto.ondewo.s2t.ListS2tLanguagesResponse} returns this
 */
proto.ondewo.s2t.ListS2tLanguagesResponse.prototype.addLanguages = function(value, opt_index) {
  return jspb.Message.addToRepeatedField(this, 1, value, opt_index);
};


/**
 * Clears the list making it empty but non-null.
 * @return {!proto.ondewo.s2t.ListS2tLanguagesResponse} returns this
 */
proto.ondewo.s2t.ListS2tLanguagesResponse.prototype.clearLanguagesList = function() {
  return this.setLanguagesList([]);
};



/**
 * List of repeated fields within this message type.
 * @private {!Array<number>}
 * @const
 */
proto.ondewo.s2t.ListS2tDomainsRequest.repeatedFields_ = [1,2];



if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.ondewo.s2t.ListS2tDomainsRequest.prototype.toObject = function(opt_includeInstance) {
  return proto.ondewo.s2t.ListS2tDomainsRequest.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.ondewo.s2t.ListS2tDomainsRequest} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.ListS2tDomainsRequest.toObject = function(includeInstance, msg) {
  var f, obj = {
languagesList: (f = jspb.Message.getRepeatedField(msg, 1)) == null ? undefined : f,
pipelineOwnersList: (f = jspb.Message.getRepeatedField(msg, 2)) == null ? undefined : f
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.ondewo.s2t.ListS2tDomainsRequest}
 */
proto.ondewo.s2t.ListS2tDomainsRequest.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.ondewo.s2t.ListS2tDomainsRequest;
  return proto.ondewo.s2t.ListS2tDomainsRequest.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.ondewo.s2t.ListS2tDomainsRequest} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.ondewo.s2t.ListS2tDomainsRequest}
 */
proto.ondewo.s2t.ListS2tDomainsRequest.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {string} */ (reader.readString());
      msg.addLanguages(value);
      break;
    case 2:
      var value = /** @type {string} */ (reader.readString());
      msg.addPipelineOwners(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.ondewo.s2t.ListS2tDomainsRequest.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.ondewo.s2t.ListS2tDomainsRequest.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.ondewo.s2t.ListS2tDomainsRequest} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.ListS2tDomainsRequest.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getLanguagesList();
  if (f.length > 0) {
    writer.writeRepeatedString(
      1,
      f
    );
  }
  f = message.getPipelineOwnersList();
  if (f.length > 0) {
    writer.writeRepeatedString(
      2,
      f
    );
  }
};


/**
 * repeated string languages = 1;
 * @return {!Array<string>}
 */
proto.ondewo.s2t.ListS2tDomainsRequest.prototype.getLanguagesList = function() {
  return /** @type {!Array<string>} */ (jspb.Message.getRepeatedField(this, 1));
};


/**
 * @param {!Array<string>} value
 * @return {!proto.ondewo.s2t.ListS2tDomainsRequest} returns this
 */
proto.ondewo.s2t.ListS2tDomainsRequest.prototype.setLanguagesList = function(value) {
  return jspb.Message.setField(this, 1, value || []);
};


/**
 * @param {string} value
 * @param {number=} opt_index
 * @return {!proto.ondewo.s2t.ListS2tDomainsRequest} returns this
 */
proto.ondewo.s2t.ListS2tDomainsRequest.prototype.addLanguages = function(value, opt_index) {
  return jspb.Message.addToRepeatedField(this, 1, value, opt_index);
};


/**
 * Clears the list making it empty but non-null.
 * @return {!proto.ondewo.s2t.ListS2tDomainsRequest} returns this
 */
proto.ondewo.s2t.ListS2tDomainsRequest.prototype.clearLanguagesList = function() {
  return this.setLanguagesList([]);
};


/**
 * repeated string pipeline_owners = 2;
 * @return {!Array<string>}
 */
proto.ondewo.s2t.ListS2tDomainsRequest.prototype.getPipelineOwnersList = function() {
  return /** @type {!Array<string>} */ (jspb.Message.getRepeatedField(this, 2));
};


/**
 * @param {!Array<string>} value
 * @return {!proto.ondewo.s2t.ListS2tDomainsRequest} returns this
 */
proto.ondewo.s2t.ListS2tDomainsRequest.prototype.setPipelineOwnersList = function(value) {
  return jspb.Message.setField(this, 2, value || []);
};


/**
 * @param {string} value
 * @param {number=} opt_index
 * @return {!proto.ondewo.s2t.ListS2tDomainsRequest} returns this
 */
proto.ondewo.s2t.ListS2tDomainsRequest.prototype.addPipelineOwners = function(value, opt_index) {
  return jspb.Message.addToRepeatedField(this, 2, value, opt_index);
};


/**
 * Clears the list making it empty but non-null.
 * @return {!proto.ondewo.s2t.ListS2tDomainsRequest} returns this
 */
proto.ondewo.s2t.ListS2tDomainsRequest.prototype.clearPipelineOwnersList = function() {
  return this.setPipelineOwnersList([]);
};



/**
 * List of repeated fields within this message type.
 * @private {!Array<number>}
 * @const
 */
proto.ondewo.s2t.ListS2tDomainsResponse.repeatedFields_ = [1];



if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.ondewo.s2t.ListS2tDomainsResponse.prototype.toObject = function(opt_includeInstance) {
  return proto.ondewo.s2t.ListS2tDomainsResponse.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.ondewo.s2t.ListS2tDomainsResponse} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.ListS2tDomainsResponse.toObject = function(includeInstance, msg) {
  var f, obj = {
domainsList: (f = jspb.Message.getRepeatedField(msg, 1)) == null ? undefined : f
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.ondewo.s2t.ListS2tDomainsResponse}
 */
proto.ondewo.s2t.ListS2tDomainsResponse.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.ondewo.s2t.ListS2tDomainsResponse;
  return proto.ondewo.s2t.ListS2tDomainsResponse.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.ondewo.s2t.ListS2tDomainsResponse} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.ondewo.s2t.ListS2tDomainsResponse}
 */
proto.ondewo.s2t.ListS2tDomainsResponse.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {string} */ (reader.readString());
      msg.addDomains(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.ondewo.s2t.ListS2tDomainsResponse.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.ondewo.s2t.ListS2tDomainsResponse.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.ondewo.s2t.ListS2tDomainsResponse} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.ListS2tDomainsResponse.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getDomainsList();
  if (f.length > 0) {
    writer.writeRepeatedString(
      1,
      f
    );
  }
};


/**
 * repeated string domains = 1;
 * @return {!Array<string>}
 */
proto.ondewo.s2t.ListS2tDomainsResponse.prototype.getDomainsList = function() {
  return /** @type {!Array<string>} */ (jspb.Message.getRepeatedField(this, 1));
};


/**
 * @param {!Array<string>} value
 * @return {!proto.ondewo.s2t.ListS2tDomainsResponse} returns this
 */
proto.ondewo.s2t.ListS2tDomainsResponse.prototype.setDomainsList = function(value) {
  return jspb.Message.setField(this, 1, value || []);
};


/**
 * @param {string} value
 * @param {number=} opt_index
 * @return {!proto.ondewo.s2t.ListS2tDomainsResponse} returns this
 */
proto.ondewo.s2t.ListS2tDomainsResponse.prototype.addDomains = function(value, opt_index) {
  return jspb.Message.addToRepeatedField(this, 1, value, opt_index);
};


/**
 * Clears the list making it empty but non-null.
 * @return {!proto.ondewo.s2t.ListS2tDomainsResponse} returns this
 */
proto.ondewo.s2t.ListS2tDomainsResponse.prototype.clearDomainsList = function() {
  return this.setDomainsList([]);
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.ondewo.s2t.S2tGetServiceInfoResponse.prototype.toObject = function(opt_includeInstance) {
  return proto.ondewo.s2t.S2tGetServiceInfoResponse.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.ondewo.s2t.S2tGetServiceInfoResponse} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.S2tGetServiceInfoResponse.toObject = function(includeInstance, msg) {
  var f, obj = {
version: jspb.Message.getFieldWithDefault(msg, 1, "")
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.ondewo.s2t.S2tGetServiceInfoResponse}
 */
proto.ondewo.s2t.S2tGetServiceInfoResponse.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.ondewo.s2t.S2tGetServiceInfoResponse;
  return proto.ondewo.s2t.S2tGetServiceInfoResponse.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.ondewo.s2t.S2tGetServiceInfoResponse} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.ondewo.s2t.S2tGetServiceInfoResponse}
 */
proto.ondewo.s2t.S2tGetServiceInfoResponse.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {string} */ (reader.readString());
      msg.setVersion(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.ondewo.s2t.S2tGetServiceInfoResponse.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.ondewo.s2t.S2tGetServiceInfoResponse.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.ondewo.s2t.S2tGetServiceInfoResponse} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.S2tGetServiceInfoResponse.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getVersion();
  if (f.length > 0) {
    writer.writeString(
      1,
      f
    );
  }
};


/**
 * optional string version = 1;
 * @return {string}
 */
proto.ondewo.s2t.S2tGetServiceInfoResponse.prototype.getVersion = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 1, ""));
};


/**
 * @param {string} value
 * @return {!proto.ondewo.s2t.S2tGetServiceInfoResponse} returns this
 */
proto.ondewo.s2t.S2tGetServiceInfoResponse.prototype.setVersion = function(value) {
  return jspb.Message.setProto3StringField(this, 1, value);
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.ondewo.s2t.Speech2TextConfig.prototype.toObject = function(opt_includeInstance) {
  return proto.ondewo.s2t.Speech2TextConfig.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.ondewo.s2t.Speech2TextConfig} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.Speech2TextConfig.toObject = function(includeInstance, msg) {
  var f, obj = {
id: jspb.Message.getFieldWithDefault(msg, 1, ""),
description: (f = msg.getDescription()) && proto.ondewo.s2t.S2tDescription.toObject(includeInstance, f),
active: jspb.Message.getBooleanFieldWithDefault(msg, 3, false),
inference: (f = msg.getInference()) && proto.ondewo.s2t.S2tInference.toObject(includeInstance, f),
streamingServer: (f = msg.getStreamingServer()) && proto.ondewo.s2t.StreamingServer.toObject(includeInstance, f),
voiceActivityDetection: (f = msg.getVoiceActivityDetection()) && proto.ondewo.s2t.VoiceActivityDetection.toObject(includeInstance, f),
postProcessing: (f = msg.getPostProcessing()) && proto.ondewo.s2t.PostProcessing.toObject(includeInstance, f),
logging: (f = msg.getLogging()) && proto.ondewo.s2t.Logging.toObject(includeInstance, f)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.ondewo.s2t.Speech2TextConfig}
 */
proto.ondewo.s2t.Speech2TextConfig.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.ondewo.s2t.Speech2TextConfig;
  return proto.ondewo.s2t.Speech2TextConfig.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.ondewo.s2t.Speech2TextConfig} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.ondewo.s2t.Speech2TextConfig}
 */
proto.ondewo.s2t.Speech2TextConfig.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {string} */ (reader.readString());
      msg.setId(value);
      break;
    case 2:
      var value = new proto.ondewo.s2t.S2tDescription;
      reader.readMessage(value,proto.ondewo.s2t.S2tDescription.deserializeBinaryFromReader);
      msg.setDescription(value);
      break;
    case 3:
      var value = /** @type {boolean} */ (reader.readBool());
      msg.setActive(value);
      break;
    case 4:
      var value = new proto.ondewo.s2t.S2tInference;
      reader.readMessage(value,proto.ondewo.s2t.S2tInference.deserializeBinaryFromReader);
      msg.setInference(value);
      break;
    case 5:
      var value = new proto.ondewo.s2t.StreamingServer;
      reader.readMessage(value,proto.ondewo.s2t.StreamingServer.deserializeBinaryFromReader);
      msg.setStreamingServer(value);
      break;
    case 6:
      var value = new proto.ondewo.s2t.VoiceActivityDetection;
      reader.readMessage(value,proto.ondewo.s2t.VoiceActivityDetection.deserializeBinaryFromReader);
      msg.setVoiceActivityDetection(value);
      break;
    case 7:
      var value = new proto.ondewo.s2t.PostProcessing;
      reader.readMessage(value,proto.ondewo.s2t.PostProcessing.deserializeBinaryFromReader);
      msg.setPostProcessing(value);
      break;
    case 8:
      var value = new proto.ondewo.s2t.Logging;
      reader.readMessage(value,proto.ondewo.s2t.Logging.deserializeBinaryFromReader);
      msg.setLogging(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.ondewo.s2t.Speech2TextConfig.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.ondewo.s2t.Speech2TextConfig.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.ondewo.s2t.Speech2TextConfig} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.Speech2TextConfig.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getId();
  if (f.length > 0) {
    writer.writeString(
      1,
      f
    );
  }
  f = message.getDescription();
  if (f != null) {
    writer.writeMessage(
      2,
      f,
      proto.ondewo.s2t.S2tDescription.serializeBinaryToWriter
    );
  }
  f = message.getActive();
  if (f) {
    writer.writeBool(
      3,
      f
    );
  }
  f = message.getInference();
  if (f != null) {
    writer.writeMessage(
      4,
      f,
      proto.ondewo.s2t.S2tInference.serializeBinaryToWriter
    );
  }
  f = message.getStreamingServer();
  if (f != null) {
    writer.writeMessage(
      5,
      f,
      proto.ondewo.s2t.StreamingServer.serializeBinaryToWriter
    );
  }
  f = message.getVoiceActivityDetection();
  if (f != null) {
    writer.writeMessage(
      6,
      f,
      proto.ondewo.s2t.VoiceActivityDetection.serializeBinaryToWriter
    );
  }
  f = message.getPostProcessing();
  if (f != null) {
    writer.writeMessage(
      7,
      f,
      proto.ondewo.s2t.PostProcessing.serializeBinaryToWriter
    );
  }
  f = message.getLogging();
  if (f != null) {
    writer.writeMessage(
      8,
      f,
      proto.ondewo.s2t.Logging.serializeBinaryToWriter
    );
  }
};


/**
 * optional string id = 1;
 * @return {string}
 */
proto.ondewo.s2t.Speech2TextConfig.prototype.getId = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 1, ""));
};


/**
 * @param {string} value
 * @return {!proto.ondewo.s2t.Speech2TextConfig} returns this
 */
proto.ondewo.s2t.Speech2TextConfig.prototype.setId = function(value) {
  return jspb.Message.setProto3StringField(this, 1, value);
};


/**
 * optional S2tDescription description = 2;
 * @return {?proto.ondewo.s2t.S2tDescription}
 */
proto.ondewo.s2t.Speech2TextConfig.prototype.getDescription = function() {
  return /** @type{?proto.ondewo.s2t.S2tDescription} */ (
    jspb.Message.getWrapperField(this, proto.ondewo.s2t.S2tDescription, 2));
};


/**
 * @param {?proto.ondewo.s2t.S2tDescription|undefined} value
 * @return {!proto.ondewo.s2t.Speech2TextConfig} returns this
*/
proto.ondewo.s2t.Speech2TextConfig.prototype.setDescription = function(value) {
  return jspb.Message.setWrapperField(this, 2, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.ondewo.s2t.Speech2TextConfig} returns this
 */
proto.ondewo.s2t.Speech2TextConfig.prototype.clearDescription = function() {
  return this.setDescription(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.Speech2TextConfig.prototype.hasDescription = function() {
  return jspb.Message.getField(this, 2) != null;
};


/**
 * optional bool active = 3;
 * @return {boolean}
 */
proto.ondewo.s2t.Speech2TextConfig.prototype.getActive = function() {
  return /** @type {boolean} */ (jspb.Message.getBooleanFieldWithDefault(this, 3, false));
};


/**
 * @param {boolean} value
 * @return {!proto.ondewo.s2t.Speech2TextConfig} returns this
 */
proto.ondewo.s2t.Speech2TextConfig.prototype.setActive = function(value) {
  return jspb.Message.setProto3BooleanField(this, 3, value);
};


/**
 * optional S2tInference inference = 4;
 * @return {?proto.ondewo.s2t.S2tInference}
 */
proto.ondewo.s2t.Speech2TextConfig.prototype.getInference = function() {
  return /** @type{?proto.ondewo.s2t.S2tInference} */ (
    jspb.Message.getWrapperField(this, proto.ondewo.s2t.S2tInference, 4));
};


/**
 * @param {?proto.ondewo.s2t.S2tInference|undefined} value
 * @return {!proto.ondewo.s2t.Speech2TextConfig} returns this
*/
proto.ondewo.s2t.Speech2TextConfig.prototype.setInference = function(value) {
  return jspb.Message.setWrapperField(this, 4, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.ondewo.s2t.Speech2TextConfig} returns this
 */
proto.ondewo.s2t.Speech2TextConfig.prototype.clearInference = function() {
  return this.setInference(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.Speech2TextConfig.prototype.hasInference = function() {
  return jspb.Message.getField(this, 4) != null;
};


/**
 * optional StreamingServer streaming_server = 5;
 * @return {?proto.ondewo.s2t.StreamingServer}
 */
proto.ondewo.s2t.Speech2TextConfig.prototype.getStreamingServer = function() {
  return /** @type{?proto.ondewo.s2t.StreamingServer} */ (
    jspb.Message.getWrapperField(this, proto.ondewo.s2t.StreamingServer, 5));
};


/**
 * @param {?proto.ondewo.s2t.StreamingServer|undefined} value
 * @return {!proto.ondewo.s2t.Speech2TextConfig} returns this
*/
proto.ondewo.s2t.Speech2TextConfig.prototype.setStreamingServer = function(value) {
  return jspb.Message.setWrapperField(this, 5, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.ondewo.s2t.Speech2TextConfig} returns this
 */
proto.ondewo.s2t.Speech2TextConfig.prototype.clearStreamingServer = function() {
  return this.setStreamingServer(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.Speech2TextConfig.prototype.hasStreamingServer = function() {
  return jspb.Message.getField(this, 5) != null;
};


/**
 * optional VoiceActivityDetection voice_activity_detection = 6;
 * @return {?proto.ondewo.s2t.VoiceActivityDetection}
 */
proto.ondewo.s2t.Speech2TextConfig.prototype.getVoiceActivityDetection = function() {
  return /** @type{?proto.ondewo.s2t.VoiceActivityDetection} */ (
    jspb.Message.getWrapperField(this, proto.ondewo.s2t.VoiceActivityDetection, 6));
};


/**
 * @param {?proto.ondewo.s2t.VoiceActivityDetection|undefined} value
 * @return {!proto.ondewo.s2t.Speech2TextConfig} returns this
*/
proto.ondewo.s2t.Speech2TextConfig.prototype.setVoiceActivityDetection = function(value) {
  return jspb.Message.setWrapperField(this, 6, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.ondewo.s2t.Speech2TextConfig} returns this
 */
proto.ondewo.s2t.Speech2TextConfig.prototype.clearVoiceActivityDetection = function() {
  return this.setVoiceActivityDetection(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.Speech2TextConfig.prototype.hasVoiceActivityDetection = function() {
  return jspb.Message.getField(this, 6) != null;
};


/**
 * optional PostProcessing post_processing = 7;
 * @return {?proto.ondewo.s2t.PostProcessing}
 */
proto.ondewo.s2t.Speech2TextConfig.prototype.getPostProcessing = function() {
  return /** @type{?proto.ondewo.s2t.PostProcessing} */ (
    jspb.Message.getWrapperField(this, proto.ondewo.s2t.PostProcessing, 7));
};


/**
 * @param {?proto.ondewo.s2t.PostProcessing|undefined} value
 * @return {!proto.ondewo.s2t.Speech2TextConfig} returns this
*/
proto.ondewo.s2t.Speech2TextConfig.prototype.setPostProcessing = function(value) {
  return jspb.Message.setWrapperField(this, 7, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.ondewo.s2t.Speech2TextConfig} returns this
 */
proto.ondewo.s2t.Speech2TextConfig.prototype.clearPostProcessing = function() {
  return this.setPostProcessing(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.Speech2TextConfig.prototype.hasPostProcessing = function() {
  return jspb.Message.getField(this, 7) != null;
};


/**
 * optional Logging logging = 8;
 * @return {?proto.ondewo.s2t.Logging}
 */
proto.ondewo.s2t.Speech2TextConfig.prototype.getLogging = function() {
  return /** @type{?proto.ondewo.s2t.Logging} */ (
    jspb.Message.getWrapperField(this, proto.ondewo.s2t.Logging, 8));
};


/**
 * @param {?proto.ondewo.s2t.Logging|undefined} value
 * @return {!proto.ondewo.s2t.Speech2TextConfig} returns this
*/
proto.ondewo.s2t.Speech2TextConfig.prototype.setLogging = function(value) {
  return jspb.Message.setWrapperField(this, 8, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.ondewo.s2t.Speech2TextConfig} returns this
 */
proto.ondewo.s2t.Speech2TextConfig.prototype.clearLogging = function() {
  return this.setLogging(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.Speech2TextConfig.prototype.hasLogging = function() {
  return jspb.Message.getField(this, 8) != null;
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.ondewo.s2t.S2tDescription.prototype.toObject = function(opt_includeInstance) {
  return proto.ondewo.s2t.S2tDescription.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.ondewo.s2t.S2tDescription} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.S2tDescription.toObject = function(includeInstance, msg) {
  var f, obj = {
language: jspb.Message.getFieldWithDefault(msg, 1, ""),
pipelineOwner: jspb.Message.getFieldWithDefault(msg, 2, ""),
domain: jspb.Message.getFieldWithDefault(msg, 3, ""),
comments: jspb.Message.getFieldWithDefault(msg, 4, "")
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.ondewo.s2t.S2tDescription}
 */
proto.ondewo.s2t.S2tDescription.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.ondewo.s2t.S2tDescription;
  return proto.ondewo.s2t.S2tDescription.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.ondewo.s2t.S2tDescription} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.ondewo.s2t.S2tDescription}
 */
proto.ondewo.s2t.S2tDescription.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {string} */ (reader.readString());
      msg.setLanguage(value);
      break;
    case 2:
      var value = /** @type {string} */ (reader.readString());
      msg.setPipelineOwner(value);
      break;
    case 3:
      var value = /** @type {string} */ (reader.readString());
      msg.setDomain(value);
      break;
    case 4:
      var value = /** @type {string} */ (reader.readString());
      msg.setComments(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.ondewo.s2t.S2tDescription.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.ondewo.s2t.S2tDescription.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.ondewo.s2t.S2tDescription} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.S2tDescription.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getLanguage();
  if (f.length > 0) {
    writer.writeString(
      1,
      f
    );
  }
  f = message.getPipelineOwner();
  if (f.length > 0) {
    writer.writeString(
      2,
      f
    );
  }
  f = message.getDomain();
  if (f.length > 0) {
    writer.writeString(
      3,
      f
    );
  }
  f = message.getComments();
  if (f.length > 0) {
    writer.writeString(
      4,
      f
    );
  }
};


/**
 * optional string language = 1;
 * @return {string}
 */
proto.ondewo.s2t.S2tDescription.prototype.getLanguage = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 1, ""));
};


/**
 * @param {string} value
 * @return {!proto.ondewo.s2t.S2tDescription} returns this
 */
proto.ondewo.s2t.S2tDescription.prototype.setLanguage = function(value) {
  return jspb.Message.setProto3StringField(this, 1, value);
};


/**
 * optional string pipeline_owner = 2;
 * @return {string}
 */
proto.ondewo.s2t.S2tDescription.prototype.getPipelineOwner = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 2, ""));
};


/**
 * @param {string} value
 * @return {!proto.ondewo.s2t.S2tDescription} returns this
 */
proto.ondewo.s2t.S2tDescription.prototype.setPipelineOwner = function(value) {
  return jspb.Message.setProto3StringField(this, 2, value);
};


/**
 * optional string domain = 3;
 * @return {string}
 */
proto.ondewo.s2t.S2tDescription.prototype.getDomain = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 3, ""));
};


/**
 * @param {string} value
 * @return {!proto.ondewo.s2t.S2tDescription} returns this
 */
proto.ondewo.s2t.S2tDescription.prototype.setDomain = function(value) {
  return jspb.Message.setProto3StringField(this, 3, value);
};


/**
 * optional string comments = 4;
 * @return {string}
 */
proto.ondewo.s2t.S2tDescription.prototype.getComments = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 4, ""));
};


/**
 * @param {string} value
 * @return {!proto.ondewo.s2t.S2tDescription} returns this
 */
proto.ondewo.s2t.S2tDescription.prototype.setComments = function(value) {
  return jspb.Message.setProto3StringField(this, 4, value);
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.ondewo.s2t.S2tInference.prototype.toObject = function(opt_includeInstance) {
  return proto.ondewo.s2t.S2tInference.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.ondewo.s2t.S2tInference} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.S2tInference.toObject = function(includeInstance, msg) {
  var f, obj = {
acousticModels: (f = msg.getAcousticModels()) && proto.ondewo.s2t.AcousticModels.toObject(includeInstance, f),
languageModels: (f = msg.getLanguageModels()) && proto.ondewo.s2t.LanguageModels.toObject(includeInstance, f),
inferenceBackend: jspb.Message.getFieldWithDefault(msg, 3, 0)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.ondewo.s2t.S2tInference}
 */
proto.ondewo.s2t.S2tInference.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.ondewo.s2t.S2tInference;
  return proto.ondewo.s2t.S2tInference.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.ondewo.s2t.S2tInference} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.ondewo.s2t.S2tInference}
 */
proto.ondewo.s2t.S2tInference.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new proto.ondewo.s2t.AcousticModels;
      reader.readMessage(value,proto.ondewo.s2t.AcousticModels.deserializeBinaryFromReader);
      msg.setAcousticModels(value);
      break;
    case 2:
      var value = new proto.ondewo.s2t.LanguageModels;
      reader.readMessage(value,proto.ondewo.s2t.LanguageModels.deserializeBinaryFromReader);
      msg.setLanguageModels(value);
      break;
    case 3:
      var value = /** @type {!proto.ondewo.s2t.InferenceBackend} */ (reader.readEnum());
      msg.setInferenceBackend(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.ondewo.s2t.S2tInference.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.ondewo.s2t.S2tInference.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.ondewo.s2t.S2tInference} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.S2tInference.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getAcousticModels();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      proto.ondewo.s2t.AcousticModels.serializeBinaryToWriter
    );
  }
  f = message.getLanguageModels();
  if (f != null) {
    writer.writeMessage(
      2,
      f,
      proto.ondewo.s2t.LanguageModels.serializeBinaryToWriter
    );
  }
  f = message.getInferenceBackend();
  if (f !== 0.0) {
    writer.writeEnum(
      3,
      f
    );
  }
};


/**
 * optional AcousticModels acoustic_models = 1;
 * @return {?proto.ondewo.s2t.AcousticModels}
 */
proto.ondewo.s2t.S2tInference.prototype.getAcousticModels = function() {
  return /** @type{?proto.ondewo.s2t.AcousticModels} */ (
    jspb.Message.getWrapperField(this, proto.ondewo.s2t.AcousticModels, 1));
};


/**
 * @param {?proto.ondewo.s2t.AcousticModels|undefined} value
 * @return {!proto.ondewo.s2t.S2tInference} returns this
*/
proto.ondewo.s2t.S2tInference.prototype.setAcousticModels = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.ondewo.s2t.S2tInference} returns this
 */
proto.ondewo.s2t.S2tInference.prototype.clearAcousticModels = function() {
  return this.setAcousticModels(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.S2tInference.prototype.hasAcousticModels = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional LanguageModels language_models = 2;
 * @return {?proto.ondewo.s2t.LanguageModels}
 */
proto.ondewo.s2t.S2tInference.prototype.getLanguageModels = function() {
  return /** @type{?proto.ondewo.s2t.LanguageModels} */ (
    jspb.Message.getWrapperField(this, proto.ondewo.s2t.LanguageModels, 2));
};


/**
 * @param {?proto.ondewo.s2t.LanguageModels|undefined} value
 * @return {!proto.ondewo.s2t.S2tInference} returns this
*/
proto.ondewo.s2t.S2tInference.prototype.setLanguageModels = function(value) {
  return jspb.Message.setWrapperField(this, 2, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.ondewo.s2t.S2tInference} returns this
 */
proto.ondewo.s2t.S2tInference.prototype.clearLanguageModels = function() {
  return this.setLanguageModels(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.S2tInference.prototype.hasLanguageModels = function() {
  return jspb.Message.getField(this, 2) != null;
};


/**
 * optional InferenceBackend inference_backend = 3;
 * @return {!proto.ondewo.s2t.InferenceBackend}
 */
proto.ondewo.s2t.S2tInference.prototype.getInferenceBackend = function() {
  return /** @type {!proto.ondewo.s2t.InferenceBackend} */ (jspb.Message.getFieldWithDefault(this, 3, 0));
};


/**
 * @param {!proto.ondewo.s2t.InferenceBackend} value
 * @return {!proto.ondewo.s2t.S2tInference} returns this
 */
proto.ondewo.s2t.S2tInference.prototype.setInferenceBackend = function(value) {
  return jspb.Message.setProto3EnumField(this, 3, value);
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.ondewo.s2t.AcousticModels.prototype.toObject = function(opt_includeInstance) {
  return proto.ondewo.s2t.AcousticModels.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.ondewo.s2t.AcousticModels} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.AcousticModels.toObject = function(includeInstance, msg) {
  var f, obj = {
type: jspb.Message.getFieldWithDefault(msg, 1, ""),
wav2vec: (f = msg.getWav2vec()) && proto.ondewo.s2t.Wav2Vec.toObject(includeInstance, f),
wav2vecTriton: (f = msg.getWav2vecTriton()) && proto.ondewo.s2t.Wav2VecTriton.toObject(includeInstance, f),
whisper: (f = msg.getWhisper()) && proto.ondewo.s2t.Whisper.toObject(includeInstance, f),
whisperTriton: (f = msg.getWhisperTriton()) && proto.ondewo.s2t.WhisperTriton.toObject(includeInstance, f),
s2tCloudServiceAmazon: (f = msg.getS2tCloudServiceAmazon()) && proto.ondewo.s2t.S2tCloudServiceAmazon.toObject(includeInstance, f),
s2tCloudServiceDeepgram: (f = msg.getS2tCloudServiceDeepgram()) && proto.ondewo.s2t.S2tCloudServiceDeepgram.toObject(includeInstance, f),
s2tCloudServiceGoogle: (f = msg.getS2tCloudServiceGoogle()) && proto.ondewo.s2t.S2tCloudServiceGoogle.toObject(includeInstance, f),
s2tCloudServiceMicrosoft: (f = msg.getS2tCloudServiceMicrosoft()) && proto.ondewo.s2t.S2tCloudServiceMicrosoft.toObject(includeInstance, f),
parakeet: (f = msg.getParakeet()) && proto.ondewo.s2t.Parakeet.toObject(includeInstance, f),
nemotronStreaming: (f = msg.getNemotronStreaming()) && proto.ondewo.s2t.NemotronStreaming.toObject(includeInstance, f)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.ondewo.s2t.AcousticModels}
 */
proto.ondewo.s2t.AcousticModels.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.ondewo.s2t.AcousticModels;
  return proto.ondewo.s2t.AcousticModels.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.ondewo.s2t.AcousticModels} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.ondewo.s2t.AcousticModels}
 */
proto.ondewo.s2t.AcousticModels.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {string} */ (reader.readString());
      msg.setType(value);
      break;
    case 2:
      var value = new proto.ondewo.s2t.Wav2Vec;
      reader.readMessage(value,proto.ondewo.s2t.Wav2Vec.deserializeBinaryFromReader);
      msg.setWav2vec(value);
      break;
    case 3:
      var value = new proto.ondewo.s2t.Wav2VecTriton;
      reader.readMessage(value,proto.ondewo.s2t.Wav2VecTriton.deserializeBinaryFromReader);
      msg.setWav2vecTriton(value);
      break;
    case 4:
      var value = new proto.ondewo.s2t.Whisper;
      reader.readMessage(value,proto.ondewo.s2t.Whisper.deserializeBinaryFromReader);
      msg.setWhisper(value);
      break;
    case 5:
      var value = new proto.ondewo.s2t.WhisperTriton;
      reader.readMessage(value,proto.ondewo.s2t.WhisperTriton.deserializeBinaryFromReader);
      msg.setWhisperTriton(value);
      break;
    case 6:
      var value = new proto.ondewo.s2t.S2tCloudServiceAmazon;
      reader.readMessage(value,proto.ondewo.s2t.S2tCloudServiceAmazon.deserializeBinaryFromReader);
      msg.setS2tCloudServiceAmazon(value);
      break;
    case 7:
      var value = new proto.ondewo.s2t.S2tCloudServiceDeepgram;
      reader.readMessage(value,proto.ondewo.s2t.S2tCloudServiceDeepgram.deserializeBinaryFromReader);
      msg.setS2tCloudServiceDeepgram(value);
      break;
    case 8:
      var value = new proto.ondewo.s2t.S2tCloudServiceGoogle;
      reader.readMessage(value,proto.ondewo.s2t.S2tCloudServiceGoogle.deserializeBinaryFromReader);
      msg.setS2tCloudServiceGoogle(value);
      break;
    case 9:
      var value = new proto.ondewo.s2t.S2tCloudServiceMicrosoft;
      reader.readMessage(value,proto.ondewo.s2t.S2tCloudServiceMicrosoft.deserializeBinaryFromReader);
      msg.setS2tCloudServiceMicrosoft(value);
      break;
    case 10:
      var value = new proto.ondewo.s2t.Parakeet;
      reader.readMessage(value,proto.ondewo.s2t.Parakeet.deserializeBinaryFromReader);
      msg.setParakeet(value);
      break;
    case 11:
      var value = new proto.ondewo.s2t.NemotronStreaming;
      reader.readMessage(value,proto.ondewo.s2t.NemotronStreaming.deserializeBinaryFromReader);
      msg.setNemotronStreaming(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.ondewo.s2t.AcousticModels.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.ondewo.s2t.AcousticModels.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.ondewo.s2t.AcousticModels} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.AcousticModels.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getType();
  if (f.length > 0) {
    writer.writeString(
      1,
      f
    );
  }
  f = message.getWav2vec();
  if (f != null) {
    writer.writeMessage(
      2,
      f,
      proto.ondewo.s2t.Wav2Vec.serializeBinaryToWriter
    );
  }
  f = message.getWav2vecTriton();
  if (f != null) {
    writer.writeMessage(
      3,
      f,
      proto.ondewo.s2t.Wav2VecTriton.serializeBinaryToWriter
    );
  }
  f = message.getWhisper();
  if (f != null) {
    writer.writeMessage(
      4,
      f,
      proto.ondewo.s2t.Whisper.serializeBinaryToWriter
    );
  }
  f = message.getWhisperTriton();
  if (f != null) {
    writer.writeMessage(
      5,
      f,
      proto.ondewo.s2t.WhisperTriton.serializeBinaryToWriter
    );
  }
  f = message.getS2tCloudServiceAmazon();
  if (f != null) {
    writer.writeMessage(
      6,
      f,
      proto.ondewo.s2t.S2tCloudServiceAmazon.serializeBinaryToWriter
    );
  }
  f = message.getS2tCloudServiceDeepgram();
  if (f != null) {
    writer.writeMessage(
      7,
      f,
      proto.ondewo.s2t.S2tCloudServiceDeepgram.serializeBinaryToWriter
    );
  }
  f = message.getS2tCloudServiceGoogle();
  if (f != null) {
    writer.writeMessage(
      8,
      f,
      proto.ondewo.s2t.S2tCloudServiceGoogle.serializeBinaryToWriter
    );
  }
  f = message.getS2tCloudServiceMicrosoft();
  if (f != null) {
    writer.writeMessage(
      9,
      f,
      proto.ondewo.s2t.S2tCloudServiceMicrosoft.serializeBinaryToWriter
    );
  }
  f = message.getParakeet();
  if (f != null) {
    writer.writeMessage(
      10,
      f,
      proto.ondewo.s2t.Parakeet.serializeBinaryToWriter
    );
  }
  f = message.getNemotronStreaming();
  if (f != null) {
    writer.writeMessage(
      11,
      f,
      proto.ondewo.s2t.NemotronStreaming.serializeBinaryToWriter
    );
  }
};


/**
 * optional string type = 1;
 * @return {string}
 */
proto.ondewo.s2t.AcousticModels.prototype.getType = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 1, ""));
};


/**
 * @param {string} value
 * @return {!proto.ondewo.s2t.AcousticModels} returns this
 */
proto.ondewo.s2t.AcousticModels.prototype.setType = function(value) {
  return jspb.Message.setProto3StringField(this, 1, value);
};


/**
 * optional Wav2Vec wav2vec = 2;
 * @return {?proto.ondewo.s2t.Wav2Vec}
 */
proto.ondewo.s2t.AcousticModels.prototype.getWav2vec = function() {
  return /** @type{?proto.ondewo.s2t.Wav2Vec} */ (
    jspb.Message.getWrapperField(this, proto.ondewo.s2t.Wav2Vec, 2));
};


/**
 * @param {?proto.ondewo.s2t.Wav2Vec|undefined} value
 * @return {!proto.ondewo.s2t.AcousticModels} returns this
*/
proto.ondewo.s2t.AcousticModels.prototype.setWav2vec = function(value) {
  return jspb.Message.setWrapperField(this, 2, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.ondewo.s2t.AcousticModels} returns this
 */
proto.ondewo.s2t.AcousticModels.prototype.clearWav2vec = function() {
  return this.setWav2vec(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.AcousticModels.prototype.hasWav2vec = function() {
  return jspb.Message.getField(this, 2) != null;
};


/**
 * optional Wav2VecTriton wav2vec_triton = 3;
 * @return {?proto.ondewo.s2t.Wav2VecTriton}
 */
proto.ondewo.s2t.AcousticModels.prototype.getWav2vecTriton = function() {
  return /** @type{?proto.ondewo.s2t.Wav2VecTriton} */ (
    jspb.Message.getWrapperField(this, proto.ondewo.s2t.Wav2VecTriton, 3));
};


/**
 * @param {?proto.ondewo.s2t.Wav2VecTriton|undefined} value
 * @return {!proto.ondewo.s2t.AcousticModels} returns this
*/
proto.ondewo.s2t.AcousticModels.prototype.setWav2vecTriton = function(value) {
  return jspb.Message.setWrapperField(this, 3, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.ondewo.s2t.AcousticModels} returns this
 */
proto.ondewo.s2t.AcousticModels.prototype.clearWav2vecTriton = function() {
  return this.setWav2vecTriton(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.AcousticModels.prototype.hasWav2vecTriton = function() {
  return jspb.Message.getField(this, 3) != null;
};


/**
 * optional Whisper whisper = 4;
 * @return {?proto.ondewo.s2t.Whisper}
 */
proto.ondewo.s2t.AcousticModels.prototype.getWhisper = function() {
  return /** @type{?proto.ondewo.s2t.Whisper} */ (
    jspb.Message.getWrapperField(this, proto.ondewo.s2t.Whisper, 4));
};


/**
 * @param {?proto.ondewo.s2t.Whisper|undefined} value
 * @return {!proto.ondewo.s2t.AcousticModels} returns this
*/
proto.ondewo.s2t.AcousticModels.prototype.setWhisper = function(value) {
  return jspb.Message.setWrapperField(this, 4, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.ondewo.s2t.AcousticModels} returns this
 */
proto.ondewo.s2t.AcousticModels.prototype.clearWhisper = function() {
  return this.setWhisper(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.AcousticModels.prototype.hasWhisper = function() {
  return jspb.Message.getField(this, 4) != null;
};


/**
 * optional WhisperTriton whisper_triton = 5;
 * @return {?proto.ondewo.s2t.WhisperTriton}
 */
proto.ondewo.s2t.AcousticModels.prototype.getWhisperTriton = function() {
  return /** @type{?proto.ondewo.s2t.WhisperTriton} */ (
    jspb.Message.getWrapperField(this, proto.ondewo.s2t.WhisperTriton, 5));
};


/**
 * @param {?proto.ondewo.s2t.WhisperTriton|undefined} value
 * @return {!proto.ondewo.s2t.AcousticModels} returns this
*/
proto.ondewo.s2t.AcousticModels.prototype.setWhisperTriton = function(value) {
  return jspb.Message.setWrapperField(this, 5, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.ondewo.s2t.AcousticModels} returns this
 */
proto.ondewo.s2t.AcousticModels.prototype.clearWhisperTriton = function() {
  return this.setWhisperTriton(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.AcousticModels.prototype.hasWhisperTriton = function() {
  return jspb.Message.getField(this, 5) != null;
};


/**
 * optional S2tCloudServiceAmazon s2t_cloud_service_amazon = 6;
 * @return {?proto.ondewo.s2t.S2tCloudServiceAmazon}
 */
proto.ondewo.s2t.AcousticModels.prototype.getS2tCloudServiceAmazon = function() {
  return /** @type{?proto.ondewo.s2t.S2tCloudServiceAmazon} */ (
    jspb.Message.getWrapperField(this, proto.ondewo.s2t.S2tCloudServiceAmazon, 6));
};


/**
 * @param {?proto.ondewo.s2t.S2tCloudServiceAmazon|undefined} value
 * @return {!proto.ondewo.s2t.AcousticModels} returns this
*/
proto.ondewo.s2t.AcousticModels.prototype.setS2tCloudServiceAmazon = function(value) {
  return jspb.Message.setWrapperField(this, 6, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.ondewo.s2t.AcousticModels} returns this
 */
proto.ondewo.s2t.AcousticModels.prototype.clearS2tCloudServiceAmazon = function() {
  return this.setS2tCloudServiceAmazon(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.AcousticModels.prototype.hasS2tCloudServiceAmazon = function() {
  return jspb.Message.getField(this, 6) != null;
};


/**
 * optional S2tCloudServiceDeepgram s2t_cloud_service_deepgram = 7;
 * @return {?proto.ondewo.s2t.S2tCloudServiceDeepgram}
 */
proto.ondewo.s2t.AcousticModels.prototype.getS2tCloudServiceDeepgram = function() {
  return /** @type{?proto.ondewo.s2t.S2tCloudServiceDeepgram} */ (
    jspb.Message.getWrapperField(this, proto.ondewo.s2t.S2tCloudServiceDeepgram, 7));
};


/**
 * @param {?proto.ondewo.s2t.S2tCloudServiceDeepgram|undefined} value
 * @return {!proto.ondewo.s2t.AcousticModels} returns this
*/
proto.ondewo.s2t.AcousticModels.prototype.setS2tCloudServiceDeepgram = function(value) {
  return jspb.Message.setWrapperField(this, 7, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.ondewo.s2t.AcousticModels} returns this
 */
proto.ondewo.s2t.AcousticModels.prototype.clearS2tCloudServiceDeepgram = function() {
  return this.setS2tCloudServiceDeepgram(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.AcousticModels.prototype.hasS2tCloudServiceDeepgram = function() {
  return jspb.Message.getField(this, 7) != null;
};


/**
 * optional S2tCloudServiceGoogle s2t_cloud_service_google = 8;
 * @return {?proto.ondewo.s2t.S2tCloudServiceGoogle}
 */
proto.ondewo.s2t.AcousticModels.prototype.getS2tCloudServiceGoogle = function() {
  return /** @type{?proto.ondewo.s2t.S2tCloudServiceGoogle} */ (
    jspb.Message.getWrapperField(this, proto.ondewo.s2t.S2tCloudServiceGoogle, 8));
};


/**
 * @param {?proto.ondewo.s2t.S2tCloudServiceGoogle|undefined} value
 * @return {!proto.ondewo.s2t.AcousticModels} returns this
*/
proto.ondewo.s2t.AcousticModels.prototype.setS2tCloudServiceGoogle = function(value) {
  return jspb.Message.setWrapperField(this, 8, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.ondewo.s2t.AcousticModels} returns this
 */
proto.ondewo.s2t.AcousticModels.prototype.clearS2tCloudServiceGoogle = function() {
  return this.setS2tCloudServiceGoogle(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.AcousticModels.prototype.hasS2tCloudServiceGoogle = function() {
  return jspb.Message.getField(this, 8) != null;
};


/**
 * optional S2tCloudServiceMicrosoft s2t_cloud_service_microsoft = 9;
 * @return {?proto.ondewo.s2t.S2tCloudServiceMicrosoft}
 */
proto.ondewo.s2t.AcousticModels.prototype.getS2tCloudServiceMicrosoft = function() {
  return /** @type{?proto.ondewo.s2t.S2tCloudServiceMicrosoft} */ (
    jspb.Message.getWrapperField(this, proto.ondewo.s2t.S2tCloudServiceMicrosoft, 9));
};


/**
 * @param {?proto.ondewo.s2t.S2tCloudServiceMicrosoft|undefined} value
 * @return {!proto.ondewo.s2t.AcousticModels} returns this
*/
proto.ondewo.s2t.AcousticModels.prototype.setS2tCloudServiceMicrosoft = function(value) {
  return jspb.Message.setWrapperField(this, 9, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.ondewo.s2t.AcousticModels} returns this
 */
proto.ondewo.s2t.AcousticModels.prototype.clearS2tCloudServiceMicrosoft = function() {
  return this.setS2tCloudServiceMicrosoft(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.AcousticModels.prototype.hasS2tCloudServiceMicrosoft = function() {
  return jspb.Message.getField(this, 9) != null;
};


/**
 * optional Parakeet parakeet = 10;
 * @return {?proto.ondewo.s2t.Parakeet}
 */
proto.ondewo.s2t.AcousticModels.prototype.getParakeet = function() {
  return /** @type{?proto.ondewo.s2t.Parakeet} */ (
    jspb.Message.getWrapperField(this, proto.ondewo.s2t.Parakeet, 10));
};


/**
 * @param {?proto.ondewo.s2t.Parakeet|undefined} value
 * @return {!proto.ondewo.s2t.AcousticModels} returns this
*/
proto.ondewo.s2t.AcousticModels.prototype.setParakeet = function(value) {
  return jspb.Message.setWrapperField(this, 10, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.ondewo.s2t.AcousticModels} returns this
 */
proto.ondewo.s2t.AcousticModels.prototype.clearParakeet = function() {
  return this.setParakeet(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.AcousticModels.prototype.hasParakeet = function() {
  return jspb.Message.getField(this, 10) != null;
};


/**
 * optional NemotronStreaming nemotron_streaming = 11;
 * @return {?proto.ondewo.s2t.NemotronStreaming}
 */
proto.ondewo.s2t.AcousticModels.prototype.getNemotronStreaming = function() {
  return /** @type{?proto.ondewo.s2t.NemotronStreaming} */ (
    jspb.Message.getWrapperField(this, proto.ondewo.s2t.NemotronStreaming, 11));
};


/**
 * @param {?proto.ondewo.s2t.NemotronStreaming|undefined} value
 * @return {!proto.ondewo.s2t.AcousticModels} returns this
*/
proto.ondewo.s2t.AcousticModels.prototype.setNemotronStreaming = function(value) {
  return jspb.Message.setWrapperField(this, 11, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.ondewo.s2t.AcousticModels} returns this
 */
proto.ondewo.s2t.AcousticModels.prototype.clearNemotronStreaming = function() {
  return this.setNemotronStreaming(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.AcousticModels.prototype.hasNemotronStreaming = function() {
  return jspb.Message.getField(this, 11) != null;
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.ondewo.s2t.S2tCloudServiceAmazon.prototype.toObject = function(opt_includeInstance) {
  return proto.ondewo.s2t.S2tCloudServiceAmazon.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.ondewo.s2t.S2tCloudServiceAmazon} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.S2tCloudServiceAmazon.toObject = function(includeInstance, msg) {
  var f, obj = {
language: jspb.Message.getFieldWithDefault(msg, 1, ""),
streamingAvailable: jspb.Message.getBooleanFieldWithDefault(msg, 2, false),
enablePartialResultsStabilization: jspb.Message.getBooleanFieldWithDefault(msg, 3, false),
partialResultsStability: jspb.Message.getFieldWithDefault(msg, 4, ""),
languageModelName: jspb.Message.getFieldWithDefault(msg, 5, ""),
vocabularyName: jspb.Message.getFieldWithDefault(msg, 6, "")
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.ondewo.s2t.S2tCloudServiceAmazon}
 */
proto.ondewo.s2t.S2tCloudServiceAmazon.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.ondewo.s2t.S2tCloudServiceAmazon;
  return proto.ondewo.s2t.S2tCloudServiceAmazon.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.ondewo.s2t.S2tCloudServiceAmazon} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.ondewo.s2t.S2tCloudServiceAmazon}
 */
proto.ondewo.s2t.S2tCloudServiceAmazon.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {string} */ (reader.readString());
      msg.setLanguage(value);
      break;
    case 2:
      var value = /** @type {boolean} */ (reader.readBool());
      msg.setStreamingAvailable(value);
      break;
    case 3:
      var value = /** @type {boolean} */ (reader.readBool());
      msg.setEnablePartialResultsStabilization(value);
      break;
    case 4:
      var value = /** @type {string} */ (reader.readString());
      msg.setPartialResultsStability(value);
      break;
    case 5:
      var value = /** @type {string} */ (reader.readString());
      msg.setLanguageModelName(value);
      break;
    case 6:
      var value = /** @type {string} */ (reader.readString());
      msg.setVocabularyName(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.ondewo.s2t.S2tCloudServiceAmazon.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.ondewo.s2t.S2tCloudServiceAmazon.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.ondewo.s2t.S2tCloudServiceAmazon} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.S2tCloudServiceAmazon.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getLanguage();
  if (f.length > 0) {
    writer.writeString(
      1,
      f
    );
  }
  f = message.getStreamingAvailable();
  if (f) {
    writer.writeBool(
      2,
      f
    );
  }
  f = message.getEnablePartialResultsStabilization();
  if (f) {
    writer.writeBool(
      3,
      f
    );
  }
  f = message.getPartialResultsStability();
  if (f.length > 0) {
    writer.writeString(
      4,
      f
    );
  }
  f = message.getLanguageModelName();
  if (f.length > 0) {
    writer.writeString(
      5,
      f
    );
  }
  f = message.getVocabularyName();
  if (f.length > 0) {
    writer.writeString(
      6,
      f
    );
  }
};


/**
 * optional string language = 1;
 * @return {string}
 */
proto.ondewo.s2t.S2tCloudServiceAmazon.prototype.getLanguage = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 1, ""));
};


/**
 * @param {string} value
 * @return {!proto.ondewo.s2t.S2tCloudServiceAmazon} returns this
 */
proto.ondewo.s2t.S2tCloudServiceAmazon.prototype.setLanguage = function(value) {
  return jspb.Message.setProto3StringField(this, 1, value);
};


/**
 * optional bool streaming_available = 2;
 * @return {boolean}
 */
proto.ondewo.s2t.S2tCloudServiceAmazon.prototype.getStreamingAvailable = function() {
  return /** @type {boolean} */ (jspb.Message.getBooleanFieldWithDefault(this, 2, false));
};


/**
 * @param {boolean} value
 * @return {!proto.ondewo.s2t.S2tCloudServiceAmazon} returns this
 */
proto.ondewo.s2t.S2tCloudServiceAmazon.prototype.setStreamingAvailable = function(value) {
  return jspb.Message.setProto3BooleanField(this, 2, value);
};


/**
 * optional bool enable_partial_results_stabilization = 3;
 * @return {boolean}
 */
proto.ondewo.s2t.S2tCloudServiceAmazon.prototype.getEnablePartialResultsStabilization = function() {
  return /** @type {boolean} */ (jspb.Message.getBooleanFieldWithDefault(this, 3, false));
};


/**
 * @param {boolean} value
 * @return {!proto.ondewo.s2t.S2tCloudServiceAmazon} returns this
 */
proto.ondewo.s2t.S2tCloudServiceAmazon.prototype.setEnablePartialResultsStabilization = function(value) {
  return jspb.Message.setProto3BooleanField(this, 3, value);
};


/**
 * optional string partial_results_stability = 4;
 * @return {string}
 */
proto.ondewo.s2t.S2tCloudServiceAmazon.prototype.getPartialResultsStability = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 4, ""));
};


/**
 * @param {string} value
 * @return {!proto.ondewo.s2t.S2tCloudServiceAmazon} returns this
 */
proto.ondewo.s2t.S2tCloudServiceAmazon.prototype.setPartialResultsStability = function(value) {
  return jspb.Message.setProto3StringField(this, 4, value);
};


/**
 * optional string language_model_name = 5;
 * @return {string}
 */
proto.ondewo.s2t.S2tCloudServiceAmazon.prototype.getLanguageModelName = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 5, ""));
};


/**
 * @param {string} value
 * @return {!proto.ondewo.s2t.S2tCloudServiceAmazon} returns this
 */
proto.ondewo.s2t.S2tCloudServiceAmazon.prototype.setLanguageModelName = function(value) {
  return jspb.Message.setProto3StringField(this, 5, value);
};


/**
 * optional string vocabulary_name = 6;
 * @return {string}
 */
proto.ondewo.s2t.S2tCloudServiceAmazon.prototype.getVocabularyName = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 6, ""));
};


/**
 * @param {string} value
 * @return {!proto.ondewo.s2t.S2tCloudServiceAmazon} returns this
 */
proto.ondewo.s2t.S2tCloudServiceAmazon.prototype.setVocabularyName = function(value) {
  return jspb.Message.setProto3StringField(this, 6, value);
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.ondewo.s2t.S2tCloudServiceDeepgram.prototype.toObject = function(opt_includeInstance) {
  return proto.ondewo.s2t.S2tCloudServiceDeepgram.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.ondewo.s2t.S2tCloudServiceDeepgram} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.S2tCloudServiceDeepgram.toObject = function(includeInstance, msg) {
  var f, obj = {
modelName: jspb.Message.getFieldWithDefault(msg, 1, ""),
language: jspb.Message.getFieldWithDefault(msg, 2, ""),
punctuate: jspb.Message.getBooleanFieldWithDefault(msg, 3, false),
smartFormat: jspb.Message.getBooleanFieldWithDefault(msg, 4, false),
numerals: jspb.Message.getBooleanFieldWithDefault(msg, 5, false),
measurements: jspb.Message.getBooleanFieldWithDefault(msg, 6, false),
dictation: jspb.Message.getBooleanFieldWithDefault(msg, 7, false)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.ondewo.s2t.S2tCloudServiceDeepgram}
 */
proto.ondewo.s2t.S2tCloudServiceDeepgram.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.ondewo.s2t.S2tCloudServiceDeepgram;
  return proto.ondewo.s2t.S2tCloudServiceDeepgram.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.ondewo.s2t.S2tCloudServiceDeepgram} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.ondewo.s2t.S2tCloudServiceDeepgram}
 */
proto.ondewo.s2t.S2tCloudServiceDeepgram.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {string} */ (reader.readString());
      msg.setModelName(value);
      break;
    case 2:
      var value = /** @type {string} */ (reader.readString());
      msg.setLanguage(value);
      break;
    case 3:
      var value = /** @type {boolean} */ (reader.readBool());
      msg.setPunctuate(value);
      break;
    case 4:
      var value = /** @type {boolean} */ (reader.readBool());
      msg.setSmartFormat(value);
      break;
    case 5:
      var value = /** @type {boolean} */ (reader.readBool());
      msg.setNumerals(value);
      break;
    case 6:
      var value = /** @type {boolean} */ (reader.readBool());
      msg.setMeasurements(value);
      break;
    case 7:
      var value = /** @type {boolean} */ (reader.readBool());
      msg.setDictation(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.ondewo.s2t.S2tCloudServiceDeepgram.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.ondewo.s2t.S2tCloudServiceDeepgram.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.ondewo.s2t.S2tCloudServiceDeepgram} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.S2tCloudServiceDeepgram.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getModelName();
  if (f.length > 0) {
    writer.writeString(
      1,
      f
    );
  }
  f = message.getLanguage();
  if (f.length > 0) {
    writer.writeString(
      2,
      f
    );
  }
  f = message.getPunctuate();
  if (f) {
    writer.writeBool(
      3,
      f
    );
  }
  f = message.getSmartFormat();
  if (f) {
    writer.writeBool(
      4,
      f
    );
  }
  f = message.getNumerals();
  if (f) {
    writer.writeBool(
      5,
      f
    );
  }
  f = message.getMeasurements();
  if (f) {
    writer.writeBool(
      6,
      f
    );
  }
  f = message.getDictation();
  if (f) {
    writer.writeBool(
      7,
      f
    );
  }
};


/**
 * optional string model_name = 1;
 * @return {string}
 */
proto.ondewo.s2t.S2tCloudServiceDeepgram.prototype.getModelName = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 1, ""));
};


/**
 * @param {string} value
 * @return {!proto.ondewo.s2t.S2tCloudServiceDeepgram} returns this
 */
proto.ondewo.s2t.S2tCloudServiceDeepgram.prototype.setModelName = function(value) {
  return jspb.Message.setProto3StringField(this, 1, value);
};


/**
 * optional string language = 2;
 * @return {string}
 */
proto.ondewo.s2t.S2tCloudServiceDeepgram.prototype.getLanguage = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 2, ""));
};


/**
 * @param {string} value
 * @return {!proto.ondewo.s2t.S2tCloudServiceDeepgram} returns this
 */
proto.ondewo.s2t.S2tCloudServiceDeepgram.prototype.setLanguage = function(value) {
  return jspb.Message.setProto3StringField(this, 2, value);
};


/**
 * optional bool punctuate = 3;
 * @return {boolean}
 */
proto.ondewo.s2t.S2tCloudServiceDeepgram.prototype.getPunctuate = function() {
  return /** @type {boolean} */ (jspb.Message.getBooleanFieldWithDefault(this, 3, false));
};


/**
 * @param {boolean} value
 * @return {!proto.ondewo.s2t.S2tCloudServiceDeepgram} returns this
 */
proto.ondewo.s2t.S2tCloudServiceDeepgram.prototype.setPunctuate = function(value) {
  return jspb.Message.setProto3BooleanField(this, 3, value);
};


/**
 * optional bool smart_format = 4;
 * @return {boolean}
 */
proto.ondewo.s2t.S2tCloudServiceDeepgram.prototype.getSmartFormat = function() {
  return /** @type {boolean} */ (jspb.Message.getBooleanFieldWithDefault(this, 4, false));
};


/**
 * @param {boolean} value
 * @return {!proto.ondewo.s2t.S2tCloudServiceDeepgram} returns this
 */
proto.ondewo.s2t.S2tCloudServiceDeepgram.prototype.setSmartFormat = function(value) {
  return jspb.Message.setProto3BooleanField(this, 4, value);
};


/**
 * optional bool numerals = 5;
 * @return {boolean}
 */
proto.ondewo.s2t.S2tCloudServiceDeepgram.prototype.getNumerals = function() {
  return /** @type {boolean} */ (jspb.Message.getBooleanFieldWithDefault(this, 5, false));
};


/**
 * @param {boolean} value
 * @return {!proto.ondewo.s2t.S2tCloudServiceDeepgram} returns this
 */
proto.ondewo.s2t.S2tCloudServiceDeepgram.prototype.setNumerals = function(value) {
  return jspb.Message.setProto3BooleanField(this, 5, value);
};


/**
 * optional bool measurements = 6;
 * @return {boolean}
 */
proto.ondewo.s2t.S2tCloudServiceDeepgram.prototype.getMeasurements = function() {
  return /** @type {boolean} */ (jspb.Message.getBooleanFieldWithDefault(this, 6, false));
};


/**
 * @param {boolean} value
 * @return {!proto.ondewo.s2t.S2tCloudServiceDeepgram} returns this
 */
proto.ondewo.s2t.S2tCloudServiceDeepgram.prototype.setMeasurements = function(value) {
  return jspb.Message.setProto3BooleanField(this, 6, value);
};


/**
 * optional bool dictation = 7;
 * @return {boolean}
 */
proto.ondewo.s2t.S2tCloudServiceDeepgram.prototype.getDictation = function() {
  return /** @type {boolean} */ (jspb.Message.getBooleanFieldWithDefault(this, 7, false));
};


/**
 * @param {boolean} value
 * @return {!proto.ondewo.s2t.S2tCloudServiceDeepgram} returns this
 */
proto.ondewo.s2t.S2tCloudServiceDeepgram.prototype.setDictation = function(value) {
  return jspb.Message.setProto3BooleanField(this, 7, value);
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.ondewo.s2t.S2tCloudServiceGoogle.prototype.toObject = function(opt_includeInstance) {
  return proto.ondewo.s2t.S2tCloudServiceGoogle.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.ondewo.s2t.S2tCloudServiceGoogle} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.S2tCloudServiceGoogle.toObject = function(includeInstance, msg) {
  var f, obj = {
modelName: jspb.Message.getFieldWithDefault(msg, 1, ""),
language: jspb.Message.getFieldWithDefault(msg, 2, ""),
enableAutomaticPunctuation: jspb.Message.getBooleanFieldWithDefault(msg, 3, false),
enableWordTimeOffsets: jspb.Message.getBooleanFieldWithDefault(msg, 4, false),
enableWordConfidence: jspb.Message.getBooleanFieldWithDefault(msg, 5, false),
transcriptNormalization: jspb.Message.getBooleanFieldWithDefault(msg, 6, false),
maxAlternatives: jspb.Message.getFieldWithDefault(msg, 7, 0)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.ondewo.s2t.S2tCloudServiceGoogle}
 */
proto.ondewo.s2t.S2tCloudServiceGoogle.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.ondewo.s2t.S2tCloudServiceGoogle;
  return proto.ondewo.s2t.S2tCloudServiceGoogle.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.ondewo.s2t.S2tCloudServiceGoogle} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.ondewo.s2t.S2tCloudServiceGoogle}
 */
proto.ondewo.s2t.S2tCloudServiceGoogle.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {string} */ (reader.readString());
      msg.setModelName(value);
      break;
    case 2:
      var value = /** @type {string} */ (reader.readString());
      msg.setLanguage(value);
      break;
    case 3:
      var value = /** @type {boolean} */ (reader.readBool());
      msg.setEnableAutomaticPunctuation(value);
      break;
    case 4:
      var value = /** @type {boolean} */ (reader.readBool());
      msg.setEnableWordTimeOffsets(value);
      break;
    case 5:
      var value = /** @type {boolean} */ (reader.readBool());
      msg.setEnableWordConfidence(value);
      break;
    case 6:
      var value = /** @type {boolean} */ (reader.readBool());
      msg.setTranscriptNormalization(value);
      break;
    case 7:
      var value = /** @type {number} */ (reader.readInt32());
      msg.setMaxAlternatives(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.ondewo.s2t.S2tCloudServiceGoogle.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.ondewo.s2t.S2tCloudServiceGoogle.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.ondewo.s2t.S2tCloudServiceGoogle} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.S2tCloudServiceGoogle.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getModelName();
  if (f.length > 0) {
    writer.writeString(
      1,
      f
    );
  }
  f = message.getLanguage();
  if (f.length > 0) {
    writer.writeString(
      2,
      f
    );
  }
  f = message.getEnableAutomaticPunctuation();
  if (f) {
    writer.writeBool(
      3,
      f
    );
  }
  f = message.getEnableWordTimeOffsets();
  if (f) {
    writer.writeBool(
      4,
      f
    );
  }
  f = message.getEnableWordConfidence();
  if (f) {
    writer.writeBool(
      5,
      f
    );
  }
  f = message.getTranscriptNormalization();
  if (f) {
    writer.writeBool(
      6,
      f
    );
  }
  f = message.getMaxAlternatives();
  if (f !== 0) {
    writer.writeInt32(
      7,
      f
    );
  }
};


/**
 * optional string model_name = 1;
 * @return {string}
 */
proto.ondewo.s2t.S2tCloudServiceGoogle.prototype.getModelName = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 1, ""));
};


/**
 * @param {string} value
 * @return {!proto.ondewo.s2t.S2tCloudServiceGoogle} returns this
 */
proto.ondewo.s2t.S2tCloudServiceGoogle.prototype.setModelName = function(value) {
  return jspb.Message.setProto3StringField(this, 1, value);
};


/**
 * optional string language = 2;
 * @return {string}
 */
proto.ondewo.s2t.S2tCloudServiceGoogle.prototype.getLanguage = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 2, ""));
};


/**
 * @param {string} value
 * @return {!proto.ondewo.s2t.S2tCloudServiceGoogle} returns this
 */
proto.ondewo.s2t.S2tCloudServiceGoogle.prototype.setLanguage = function(value) {
  return jspb.Message.setProto3StringField(this, 2, value);
};


/**
 * optional bool enable_automatic_punctuation = 3;
 * @return {boolean}
 */
proto.ondewo.s2t.S2tCloudServiceGoogle.prototype.getEnableAutomaticPunctuation = function() {
  return /** @type {boolean} */ (jspb.Message.getBooleanFieldWithDefault(this, 3, false));
};


/**
 * @param {boolean} value
 * @return {!proto.ondewo.s2t.S2tCloudServiceGoogle} returns this
 */
proto.ondewo.s2t.S2tCloudServiceGoogle.prototype.setEnableAutomaticPunctuation = function(value) {
  return jspb.Message.setProto3BooleanField(this, 3, value);
};


/**
 * optional bool enable_word_time_offsets = 4;
 * @return {boolean}
 */
proto.ondewo.s2t.S2tCloudServiceGoogle.prototype.getEnableWordTimeOffsets = function() {
  return /** @type {boolean} */ (jspb.Message.getBooleanFieldWithDefault(this, 4, false));
};


/**
 * @param {boolean} value
 * @return {!proto.ondewo.s2t.S2tCloudServiceGoogle} returns this
 */
proto.ondewo.s2t.S2tCloudServiceGoogle.prototype.setEnableWordTimeOffsets = function(value) {
  return jspb.Message.setProto3BooleanField(this, 4, value);
};


/**
 * optional bool enable_word_confidence = 5;
 * @return {boolean}
 */
proto.ondewo.s2t.S2tCloudServiceGoogle.prototype.getEnableWordConfidence = function() {
  return /** @type {boolean} */ (jspb.Message.getBooleanFieldWithDefault(this, 5, false));
};


/**
 * @param {boolean} value
 * @return {!proto.ondewo.s2t.S2tCloudServiceGoogle} returns this
 */
proto.ondewo.s2t.S2tCloudServiceGoogle.prototype.setEnableWordConfidence = function(value) {
  return jspb.Message.setProto3BooleanField(this, 5, value);
};


/**
 * optional bool transcript_normalization = 6;
 * @return {boolean}
 */
proto.ondewo.s2t.S2tCloudServiceGoogle.prototype.getTranscriptNormalization = function() {
  return /** @type {boolean} */ (jspb.Message.getBooleanFieldWithDefault(this, 6, false));
};


/**
 * @param {boolean} value
 * @return {!proto.ondewo.s2t.S2tCloudServiceGoogle} returns this
 */
proto.ondewo.s2t.S2tCloudServiceGoogle.prototype.setTranscriptNormalization = function(value) {
  return jspb.Message.setProto3BooleanField(this, 6, value);
};


/**
 * optional int32 max_alternatives = 7;
 * @return {number}
 */
proto.ondewo.s2t.S2tCloudServiceGoogle.prototype.getMaxAlternatives = function() {
  return /** @type {number} */ (jspb.Message.getFieldWithDefault(this, 7, 0));
};


/**
 * @param {number} value
 * @return {!proto.ondewo.s2t.S2tCloudServiceGoogle} returns this
 */
proto.ondewo.s2t.S2tCloudServiceGoogle.prototype.setMaxAlternatives = function(value) {
  return jspb.Message.setProto3IntField(this, 7, value);
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.ondewo.s2t.S2tCloudServiceMicrosoft.prototype.toObject = function(opt_includeInstance) {
  return proto.ondewo.s2t.S2tCloudServiceMicrosoft.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.ondewo.s2t.S2tCloudServiceMicrosoft} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.S2tCloudServiceMicrosoft.toObject = function(includeInstance, msg) {
  var f, obj = {
language: jspb.Message.getFieldWithDefault(msg, 1, ""),
useFastTranscriptionApi: jspb.Message.getBooleanFieldWithDefault(msg, 2, false),
useDetailedOutputFormat: jspb.Message.getBooleanFieldWithDefault(msg, 3, false)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.ondewo.s2t.S2tCloudServiceMicrosoft}
 */
proto.ondewo.s2t.S2tCloudServiceMicrosoft.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.ondewo.s2t.S2tCloudServiceMicrosoft;
  return proto.ondewo.s2t.S2tCloudServiceMicrosoft.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.ondewo.s2t.S2tCloudServiceMicrosoft} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.ondewo.s2t.S2tCloudServiceMicrosoft}
 */
proto.ondewo.s2t.S2tCloudServiceMicrosoft.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {string} */ (reader.readString());
      msg.setLanguage(value);
      break;
    case 2:
      var value = /** @type {boolean} */ (reader.readBool());
      msg.setUseFastTranscriptionApi(value);
      break;
    case 3:
      var value = /** @type {boolean} */ (reader.readBool());
      msg.setUseDetailedOutputFormat(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.ondewo.s2t.S2tCloudServiceMicrosoft.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.ondewo.s2t.S2tCloudServiceMicrosoft.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.ondewo.s2t.S2tCloudServiceMicrosoft} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.S2tCloudServiceMicrosoft.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getLanguage();
  if (f.length > 0) {
    writer.writeString(
      1,
      f
    );
  }
  f = message.getUseFastTranscriptionApi();
  if (f) {
    writer.writeBool(
      2,
      f
    );
  }
  f = message.getUseDetailedOutputFormat();
  if (f) {
    writer.writeBool(
      3,
      f
    );
  }
};


/**
 * optional string language = 1;
 * @return {string}
 */
proto.ondewo.s2t.S2tCloudServiceMicrosoft.prototype.getLanguage = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 1, ""));
};


/**
 * @param {string} value
 * @return {!proto.ondewo.s2t.S2tCloudServiceMicrosoft} returns this
 */
proto.ondewo.s2t.S2tCloudServiceMicrosoft.prototype.setLanguage = function(value) {
  return jspb.Message.setProto3StringField(this, 1, value);
};


/**
 * optional bool use_fast_transcription_api = 2;
 * @return {boolean}
 */
proto.ondewo.s2t.S2tCloudServiceMicrosoft.prototype.getUseFastTranscriptionApi = function() {
  return /** @type {boolean} */ (jspb.Message.getBooleanFieldWithDefault(this, 2, false));
};


/**
 * @param {boolean} value
 * @return {!proto.ondewo.s2t.S2tCloudServiceMicrosoft} returns this
 */
proto.ondewo.s2t.S2tCloudServiceMicrosoft.prototype.setUseFastTranscriptionApi = function(value) {
  return jspb.Message.setProto3BooleanField(this, 2, value);
};


/**
 * optional bool use_detailed_output_format = 3;
 * @return {boolean}
 */
proto.ondewo.s2t.S2tCloudServiceMicrosoft.prototype.getUseDetailedOutputFormat = function() {
  return /** @type {boolean} */ (jspb.Message.getBooleanFieldWithDefault(this, 3, false));
};


/**
 * @param {boolean} value
 * @return {!proto.ondewo.s2t.S2tCloudServiceMicrosoft} returns this
 */
proto.ondewo.s2t.S2tCloudServiceMicrosoft.prototype.setUseDetailedOutputFormat = function(value) {
  return jspb.Message.setProto3BooleanField(this, 3, value);
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.ondewo.s2t.Whisper.prototype.toObject = function(opt_includeInstance) {
  return proto.ondewo.s2t.Whisper.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.ondewo.s2t.Whisper} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.Whisper.toObject = function(includeInstance, msg) {
  var f, obj = {
modelPath: jspb.Message.getFieldWithDefault(msg, 1, ""),
useGpu: jspb.Message.getBooleanFieldWithDefault(msg, 2, false),
language: jspb.Message.getFieldWithDefault(msg, 3, ""),
task: jspb.Message.getFieldWithDefault(msg, 4, "")
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.ondewo.s2t.Whisper}
 */
proto.ondewo.s2t.Whisper.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.ondewo.s2t.Whisper;
  return proto.ondewo.s2t.Whisper.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.ondewo.s2t.Whisper} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.ondewo.s2t.Whisper}
 */
proto.ondewo.s2t.Whisper.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {string} */ (reader.readString());
      msg.setModelPath(value);
      break;
    case 2:
      var value = /** @type {boolean} */ (reader.readBool());
      msg.setUseGpu(value);
      break;
    case 3:
      var value = /** @type {string} */ (reader.readString());
      msg.setLanguage(value);
      break;
    case 4:
      var value = /** @type {string} */ (reader.readString());
      msg.setTask(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.ondewo.s2t.Whisper.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.ondewo.s2t.Whisper.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.ondewo.s2t.Whisper} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.Whisper.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getModelPath();
  if (f.length > 0) {
    writer.writeString(
      1,
      f
    );
  }
  f = message.getUseGpu();
  if (f) {
    writer.writeBool(
      2,
      f
    );
  }
  f = message.getLanguage();
  if (f.length > 0) {
    writer.writeString(
      3,
      f
    );
  }
  f = message.getTask();
  if (f.length > 0) {
    writer.writeString(
      4,
      f
    );
  }
};


/**
 * optional string model_path = 1;
 * @return {string}
 */
proto.ondewo.s2t.Whisper.prototype.getModelPath = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 1, ""));
};


/**
 * @param {string} value
 * @return {!proto.ondewo.s2t.Whisper} returns this
 */
proto.ondewo.s2t.Whisper.prototype.setModelPath = function(value) {
  return jspb.Message.setProto3StringField(this, 1, value);
};


/**
 * optional bool use_gpu = 2;
 * @return {boolean}
 */
proto.ondewo.s2t.Whisper.prototype.getUseGpu = function() {
  return /** @type {boolean} */ (jspb.Message.getBooleanFieldWithDefault(this, 2, false));
};


/**
 * @param {boolean} value
 * @return {!proto.ondewo.s2t.Whisper} returns this
 */
proto.ondewo.s2t.Whisper.prototype.setUseGpu = function(value) {
  return jspb.Message.setProto3BooleanField(this, 2, value);
};


/**
 * optional string language = 3;
 * @return {string}
 */
proto.ondewo.s2t.Whisper.prototype.getLanguage = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 3, ""));
};


/**
 * @param {string} value
 * @return {!proto.ondewo.s2t.Whisper} returns this
 */
proto.ondewo.s2t.Whisper.prototype.setLanguage = function(value) {
  return jspb.Message.setProto3StringField(this, 3, value);
};


/**
 * optional string task = 4;
 * @return {string}
 */
proto.ondewo.s2t.Whisper.prototype.getTask = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 4, ""));
};


/**
 * @param {string} value
 * @return {!proto.ondewo.s2t.Whisper} returns this
 */
proto.ondewo.s2t.Whisper.prototype.setTask = function(value) {
  return jspb.Message.setProto3StringField(this, 4, value);
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.ondewo.s2t.WhisperTriton.prototype.toObject = function(opt_includeInstance) {
  return proto.ondewo.s2t.WhisperTriton.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.ondewo.s2t.WhisperTriton} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.WhisperTriton.toObject = function(includeInstance, msg) {
  var f, obj = {
processorPath: jspb.Message.getFieldWithDefault(msg, 1, ""),
tritonModelName: jspb.Message.getFieldWithDefault(msg, 2, ""),
tritonModelVersion: jspb.Message.getFieldWithDefault(msg, 3, ""),
checkStatusTimeout: jspb.Message.getFieldWithDefault(msg, 4, 0),
language: jspb.Message.getFieldWithDefault(msg, 5, ""),
task: jspb.Message.getFieldWithDefault(msg, 6, ""),
tritonServerHost: jspb.Message.getFieldWithDefault(msg, 7, ""),
tritonServerPort: jspb.Message.getFieldWithDefault(msg, 8, 0)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.ondewo.s2t.WhisperTriton}
 */
proto.ondewo.s2t.WhisperTriton.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.ondewo.s2t.WhisperTriton;
  return proto.ondewo.s2t.WhisperTriton.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.ondewo.s2t.WhisperTriton} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.ondewo.s2t.WhisperTriton}
 */
proto.ondewo.s2t.WhisperTriton.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {string} */ (reader.readString());
      msg.setProcessorPath(value);
      break;
    case 2:
      var value = /** @type {string} */ (reader.readString());
      msg.setTritonModelName(value);
      break;
    case 3:
      var value = /** @type {string} */ (reader.readString());
      msg.setTritonModelVersion(value);
      break;
    case 4:
      var value = /** @type {number} */ (reader.readInt64());
      msg.setCheckStatusTimeout(value);
      break;
    case 5:
      var value = /** @type {string} */ (reader.readString());
      msg.setLanguage(value);
      break;
    case 6:
      var value = /** @type {string} */ (reader.readString());
      msg.setTask(value);
      break;
    case 7:
      var value = /** @type {string} */ (reader.readString());
      msg.setTritonServerHost(value);
      break;
    case 8:
      var value = /** @type {number} */ (reader.readInt64());
      msg.setTritonServerPort(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.ondewo.s2t.WhisperTriton.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.ondewo.s2t.WhisperTriton.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.ondewo.s2t.WhisperTriton} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.WhisperTriton.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getProcessorPath();
  if (f.length > 0) {
    writer.writeString(
      1,
      f
    );
  }
  f = message.getTritonModelName();
  if (f.length > 0) {
    writer.writeString(
      2,
      f
    );
  }
  f = message.getTritonModelVersion();
  if (f.length > 0) {
    writer.writeString(
      3,
      f
    );
  }
  f = message.getCheckStatusTimeout();
  if (f !== 0) {
    writer.writeInt64(
      4,
      f
    );
  }
  f = message.getLanguage();
  if (f.length > 0) {
    writer.writeString(
      5,
      f
    );
  }
  f = message.getTask();
  if (f.length > 0) {
    writer.writeString(
      6,
      f
    );
  }
  f = message.getTritonServerHost();
  if (f.length > 0) {
    writer.writeString(
      7,
      f
    );
  }
  f = message.getTritonServerPort();
  if (f !== 0) {
    writer.writeInt64(
      8,
      f
    );
  }
};


/**
 * optional string processor_path = 1;
 * @return {string}
 */
proto.ondewo.s2t.WhisperTriton.prototype.getProcessorPath = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 1, ""));
};


/**
 * @param {string} value
 * @return {!proto.ondewo.s2t.WhisperTriton} returns this
 */
proto.ondewo.s2t.WhisperTriton.prototype.setProcessorPath = function(value) {
  return jspb.Message.setProto3StringField(this, 1, value);
};


/**
 * optional string triton_model_name = 2;
 * @return {string}
 */
proto.ondewo.s2t.WhisperTriton.prototype.getTritonModelName = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 2, ""));
};


/**
 * @param {string} value
 * @return {!proto.ondewo.s2t.WhisperTriton} returns this
 */
proto.ondewo.s2t.WhisperTriton.prototype.setTritonModelName = function(value) {
  return jspb.Message.setProto3StringField(this, 2, value);
};


/**
 * optional string triton_model_version = 3;
 * @return {string}
 */
proto.ondewo.s2t.WhisperTriton.prototype.getTritonModelVersion = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 3, ""));
};


/**
 * @param {string} value
 * @return {!proto.ondewo.s2t.WhisperTriton} returns this
 */
proto.ondewo.s2t.WhisperTriton.prototype.setTritonModelVersion = function(value) {
  return jspb.Message.setProto3StringField(this, 3, value);
};


/**
 * optional int64 check_status_timeout = 4;
 * @return {number}
 */
proto.ondewo.s2t.WhisperTriton.prototype.getCheckStatusTimeout = function() {
  return /** @type {number} */ (jspb.Message.getFieldWithDefault(this, 4, 0));
};


/**
 * @param {number} value
 * @return {!proto.ondewo.s2t.WhisperTriton} returns this
 */
proto.ondewo.s2t.WhisperTriton.prototype.setCheckStatusTimeout = function(value) {
  return jspb.Message.setProto3IntField(this, 4, value);
};


/**
 * optional string language = 5;
 * @return {string}
 */
proto.ondewo.s2t.WhisperTriton.prototype.getLanguage = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 5, ""));
};


/**
 * @param {string} value
 * @return {!proto.ondewo.s2t.WhisperTriton} returns this
 */
proto.ondewo.s2t.WhisperTriton.prototype.setLanguage = function(value) {
  return jspb.Message.setProto3StringField(this, 5, value);
};


/**
 * optional string task = 6;
 * @return {string}
 */
proto.ondewo.s2t.WhisperTriton.prototype.getTask = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 6, ""));
};


/**
 * @param {string} value
 * @return {!proto.ondewo.s2t.WhisperTriton} returns this
 */
proto.ondewo.s2t.WhisperTriton.prototype.setTask = function(value) {
  return jspb.Message.setProto3StringField(this, 6, value);
};


/**
 * optional string triton_server_host = 7;
 * @return {string}
 */
proto.ondewo.s2t.WhisperTriton.prototype.getTritonServerHost = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 7, ""));
};


/**
 * @param {string} value
 * @return {!proto.ondewo.s2t.WhisperTriton} returns this
 */
proto.ondewo.s2t.WhisperTriton.prototype.setTritonServerHost = function(value) {
  return jspb.Message.setProto3StringField(this, 7, value);
};


/**
 * optional int64 triton_server_port = 8;
 * @return {number}
 */
proto.ondewo.s2t.WhisperTriton.prototype.getTritonServerPort = function() {
  return /** @type {number} */ (jspb.Message.getFieldWithDefault(this, 8, 0));
};


/**
 * @param {number} value
 * @return {!proto.ondewo.s2t.WhisperTriton} returns this
 */
proto.ondewo.s2t.WhisperTriton.prototype.setTritonServerPort = function(value) {
  return jspb.Message.setProto3IntField(this, 8, value);
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.ondewo.s2t.Wav2Vec.prototype.toObject = function(opt_includeInstance) {
  return proto.ondewo.s2t.Wav2Vec.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.ondewo.s2t.Wav2Vec} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.Wav2Vec.toObject = function(includeInstance, msg) {
  var f, obj = {
modelPath: jspb.Message.getFieldWithDefault(msg, 1, ""),
useGpu: jspb.Message.getBooleanFieldWithDefault(msg, 2, false)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.ondewo.s2t.Wav2Vec}
 */
proto.ondewo.s2t.Wav2Vec.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.ondewo.s2t.Wav2Vec;
  return proto.ondewo.s2t.Wav2Vec.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.ondewo.s2t.Wav2Vec} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.ondewo.s2t.Wav2Vec}
 */
proto.ondewo.s2t.Wav2Vec.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {string} */ (reader.readString());
      msg.setModelPath(value);
      break;
    case 2:
      var value = /** @type {boolean} */ (reader.readBool());
      msg.setUseGpu(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.ondewo.s2t.Wav2Vec.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.ondewo.s2t.Wav2Vec.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.ondewo.s2t.Wav2Vec} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.Wav2Vec.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getModelPath();
  if (f.length > 0) {
    writer.writeString(
      1,
      f
    );
  }
  f = message.getUseGpu();
  if (f) {
    writer.writeBool(
      2,
      f
    );
  }
};


/**
 * optional string model_path = 1;
 * @return {string}
 */
proto.ondewo.s2t.Wav2Vec.prototype.getModelPath = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 1, ""));
};


/**
 * @param {string} value
 * @return {!proto.ondewo.s2t.Wav2Vec} returns this
 */
proto.ondewo.s2t.Wav2Vec.prototype.setModelPath = function(value) {
  return jspb.Message.setProto3StringField(this, 1, value);
};


/**
 * optional bool use_gpu = 2;
 * @return {boolean}
 */
proto.ondewo.s2t.Wav2Vec.prototype.getUseGpu = function() {
  return /** @type {boolean} */ (jspb.Message.getBooleanFieldWithDefault(this, 2, false));
};


/**
 * @param {boolean} value
 * @return {!proto.ondewo.s2t.Wav2Vec} returns this
 */
proto.ondewo.s2t.Wav2Vec.prototype.setUseGpu = function(value) {
  return jspb.Message.setProto3BooleanField(this, 2, value);
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.ondewo.s2t.Wav2VecTriton.prototype.toObject = function(opt_includeInstance) {
  return proto.ondewo.s2t.Wav2VecTriton.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.ondewo.s2t.Wav2VecTriton} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.Wav2VecTriton.toObject = function(includeInstance, msg) {
  var f, obj = {
processorPath: jspb.Message.getFieldWithDefault(msg, 1, ""),
tritonModelName: jspb.Message.getFieldWithDefault(msg, 2, ""),
tritonModelVersion: jspb.Message.getFieldWithDefault(msg, 3, ""),
checkStatusTimeout: jspb.Message.getFieldWithDefault(msg, 4, 0),
tritonServerHost: jspb.Message.getFieldWithDefault(msg, 5, ""),
tritonServerPort: jspb.Message.getFieldWithDefault(msg, 6, 0)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.ondewo.s2t.Wav2VecTriton}
 */
proto.ondewo.s2t.Wav2VecTriton.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.ondewo.s2t.Wav2VecTriton;
  return proto.ondewo.s2t.Wav2VecTriton.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.ondewo.s2t.Wav2VecTriton} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.ondewo.s2t.Wav2VecTriton}
 */
proto.ondewo.s2t.Wav2VecTriton.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {string} */ (reader.readString());
      msg.setProcessorPath(value);
      break;
    case 2:
      var value = /** @type {string} */ (reader.readString());
      msg.setTritonModelName(value);
      break;
    case 3:
      var value = /** @type {string} */ (reader.readString());
      msg.setTritonModelVersion(value);
      break;
    case 4:
      var value = /** @type {number} */ (reader.readInt64());
      msg.setCheckStatusTimeout(value);
      break;
    case 5:
      var value = /** @type {string} */ (reader.readString());
      msg.setTritonServerHost(value);
      break;
    case 6:
      var value = /** @type {number} */ (reader.readInt64());
      msg.setTritonServerPort(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.ondewo.s2t.Wav2VecTriton.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.ondewo.s2t.Wav2VecTriton.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.ondewo.s2t.Wav2VecTriton} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.Wav2VecTriton.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getProcessorPath();
  if (f.length > 0) {
    writer.writeString(
      1,
      f
    );
  }
  f = message.getTritonModelName();
  if (f.length > 0) {
    writer.writeString(
      2,
      f
    );
  }
  f = message.getTritonModelVersion();
  if (f.length > 0) {
    writer.writeString(
      3,
      f
    );
  }
  f = message.getCheckStatusTimeout();
  if (f !== 0) {
    writer.writeInt64(
      4,
      f
    );
  }
  f = message.getTritonServerHost();
  if (f.length > 0) {
    writer.writeString(
      5,
      f
    );
  }
  f = message.getTritonServerPort();
  if (f !== 0) {
    writer.writeInt64(
      6,
      f
    );
  }
};


/**
 * optional string processor_path = 1;
 * @return {string}
 */
proto.ondewo.s2t.Wav2VecTriton.prototype.getProcessorPath = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 1, ""));
};


/**
 * @param {string} value
 * @return {!proto.ondewo.s2t.Wav2VecTriton} returns this
 */
proto.ondewo.s2t.Wav2VecTriton.prototype.setProcessorPath = function(value) {
  return jspb.Message.setProto3StringField(this, 1, value);
};


/**
 * optional string triton_model_name = 2;
 * @return {string}
 */
proto.ondewo.s2t.Wav2VecTriton.prototype.getTritonModelName = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 2, ""));
};


/**
 * @param {string} value
 * @return {!proto.ondewo.s2t.Wav2VecTriton} returns this
 */
proto.ondewo.s2t.Wav2VecTriton.prototype.setTritonModelName = function(value) {
  return jspb.Message.setProto3StringField(this, 2, value);
};


/**
 * optional string triton_model_version = 3;
 * @return {string}
 */
proto.ondewo.s2t.Wav2VecTriton.prototype.getTritonModelVersion = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 3, ""));
};


/**
 * @param {string} value
 * @return {!proto.ondewo.s2t.Wav2VecTriton} returns this
 */
proto.ondewo.s2t.Wav2VecTriton.prototype.setTritonModelVersion = function(value) {
  return jspb.Message.setProto3StringField(this, 3, value);
};


/**
 * optional int64 check_status_timeout = 4;
 * @return {number}
 */
proto.ondewo.s2t.Wav2VecTriton.prototype.getCheckStatusTimeout = function() {
  return /** @type {number} */ (jspb.Message.getFieldWithDefault(this, 4, 0));
};


/**
 * @param {number} value
 * @return {!proto.ondewo.s2t.Wav2VecTriton} returns this
 */
proto.ondewo.s2t.Wav2VecTriton.prototype.setCheckStatusTimeout = function(value) {
  return jspb.Message.setProto3IntField(this, 4, value);
};


/**
 * optional string triton_server_host = 5;
 * @return {string}
 */
proto.ondewo.s2t.Wav2VecTriton.prototype.getTritonServerHost = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 5, ""));
};


/**
 * @param {string} value
 * @return {!proto.ondewo.s2t.Wav2VecTriton} returns this
 */
proto.ondewo.s2t.Wav2VecTriton.prototype.setTritonServerHost = function(value) {
  return jspb.Message.setProto3StringField(this, 5, value);
};


/**
 * optional int64 triton_server_port = 6;
 * @return {number}
 */
proto.ondewo.s2t.Wav2VecTriton.prototype.getTritonServerPort = function() {
  return /** @type {number} */ (jspb.Message.getFieldWithDefault(this, 6, 0));
};


/**
 * @param {number} value
 * @return {!proto.ondewo.s2t.Wav2VecTriton} returns this
 */
proto.ondewo.s2t.Wav2VecTriton.prototype.setTritonServerPort = function(value) {
  return jspb.Message.setProto3IntField(this, 6, value);
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.ondewo.s2t.Parakeet.prototype.toObject = function(opt_includeInstance) {
  return proto.ondewo.s2t.Parakeet.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.ondewo.s2t.Parakeet} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.Parakeet.toObject = function(includeInstance, msg) {
  var f, obj = {
tritonModelName: jspb.Message.getFieldWithDefault(msg, 1, ""),
tritonModelVersion: jspb.Message.getFieldWithDefault(msg, 2, ""),
checkStatusTimeout: jspb.Message.getFieldWithDefault(msg, 3, 0),
tritonServerHost: jspb.Message.getFieldWithDefault(msg, 4, ""),
tritonServerPort: jspb.Message.getFieldWithDefault(msg, 5, 0)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.ondewo.s2t.Parakeet}
 */
proto.ondewo.s2t.Parakeet.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.ondewo.s2t.Parakeet;
  return proto.ondewo.s2t.Parakeet.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.ondewo.s2t.Parakeet} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.ondewo.s2t.Parakeet}
 */
proto.ondewo.s2t.Parakeet.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {string} */ (reader.readString());
      msg.setTritonModelName(value);
      break;
    case 2:
      var value = /** @type {string} */ (reader.readString());
      msg.setTritonModelVersion(value);
      break;
    case 3:
      var value = /** @type {number} */ (reader.readInt64());
      msg.setCheckStatusTimeout(value);
      break;
    case 4:
      var value = /** @type {string} */ (reader.readString());
      msg.setTritonServerHost(value);
      break;
    case 5:
      var value = /** @type {number} */ (reader.readInt64());
      msg.setTritonServerPort(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.ondewo.s2t.Parakeet.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.ondewo.s2t.Parakeet.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.ondewo.s2t.Parakeet} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.Parakeet.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getTritonModelName();
  if (f.length > 0) {
    writer.writeString(
      1,
      f
    );
  }
  f = message.getTritonModelVersion();
  if (f.length > 0) {
    writer.writeString(
      2,
      f
    );
  }
  f = message.getCheckStatusTimeout();
  if (f !== 0) {
    writer.writeInt64(
      3,
      f
    );
  }
  f = message.getTritonServerHost();
  if (f.length > 0) {
    writer.writeString(
      4,
      f
    );
  }
  f = message.getTritonServerPort();
  if (f !== 0) {
    writer.writeInt64(
      5,
      f
    );
  }
};


/**
 * optional string triton_model_name = 1;
 * @return {string}
 */
proto.ondewo.s2t.Parakeet.prototype.getTritonModelName = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 1, ""));
};


/**
 * @param {string} value
 * @return {!proto.ondewo.s2t.Parakeet} returns this
 */
proto.ondewo.s2t.Parakeet.prototype.setTritonModelName = function(value) {
  return jspb.Message.setProto3StringField(this, 1, value);
};


/**
 * optional string triton_model_version = 2;
 * @return {string}
 */
proto.ondewo.s2t.Parakeet.prototype.getTritonModelVersion = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 2, ""));
};


/**
 * @param {string} value
 * @return {!proto.ondewo.s2t.Parakeet} returns this
 */
proto.ondewo.s2t.Parakeet.prototype.setTritonModelVersion = function(value) {
  return jspb.Message.setProto3StringField(this, 2, value);
};


/**
 * optional int64 check_status_timeout = 3;
 * @return {number}
 */
proto.ondewo.s2t.Parakeet.prototype.getCheckStatusTimeout = function() {
  return /** @type {number} */ (jspb.Message.getFieldWithDefault(this, 3, 0));
};


/**
 * @param {number} value
 * @return {!proto.ondewo.s2t.Parakeet} returns this
 */
proto.ondewo.s2t.Parakeet.prototype.setCheckStatusTimeout = function(value) {
  return jspb.Message.setProto3IntField(this, 3, value);
};


/**
 * optional string triton_server_host = 4;
 * @return {string}
 */
proto.ondewo.s2t.Parakeet.prototype.getTritonServerHost = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 4, ""));
};


/**
 * @param {string} value
 * @return {!proto.ondewo.s2t.Parakeet} returns this
 */
proto.ondewo.s2t.Parakeet.prototype.setTritonServerHost = function(value) {
  return jspb.Message.setProto3StringField(this, 4, value);
};


/**
 * optional int64 triton_server_port = 5;
 * @return {number}
 */
proto.ondewo.s2t.Parakeet.prototype.getTritonServerPort = function() {
  return /** @type {number} */ (jspb.Message.getFieldWithDefault(this, 5, 0));
};


/**
 * @param {number} value
 * @return {!proto.ondewo.s2t.Parakeet} returns this
 */
proto.ondewo.s2t.Parakeet.prototype.setTritonServerPort = function(value) {
  return jspb.Message.setProto3IntField(this, 5, value);
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.ondewo.s2t.NemotronStreaming.prototype.toObject = function(opt_includeInstance) {
  return proto.ondewo.s2t.NemotronStreaming.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.ondewo.s2t.NemotronStreaming} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.NemotronStreaming.toObject = function(includeInstance, msg) {
  var f, obj = {
tritonModelName: jspb.Message.getFieldWithDefault(msg, 1, ""),
tritonModelVersion: (f = jspb.Message.getField(msg, 2)) == null ? undefined : f,
offlineTritonModelName: jspb.Message.getFieldWithDefault(msg, 3, ""),
offlineTritonModelVersion: (f = jspb.Message.getField(msg, 4)) == null ? undefined : f,
checkStatusTimeout: (f = jspb.Message.getField(msg, 5)) == null ? undefined : f,
tritonServerHost: jspb.Message.getFieldWithDefault(msg, 6, ""),
tritonServerPort: (f = jspb.Message.getField(msg, 7)) == null ? undefined : f,
language: (f = jspb.Message.getField(msg, 8)) == null ? undefined : f,
lookahead: (f = jspb.Message.getField(msg, 9)) == null ? undefined : f,
wordTiming: (f = jspb.Message.getField(msg, 10)) == null ? undefined : f,
finalFromOffline: jspb.Message.getBooleanFieldWithDefault(msg, 11, false),
applyTranscribeNotFinalPeriod: jspb.Message.getBooleanFieldWithDefault(msg, 12, false),
requestTimeoutSeconds: (f = jspb.Message.getOptionalFloatingPointField(msg, 13)) == null ? undefined : f
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.ondewo.s2t.NemotronStreaming}
 */
proto.ondewo.s2t.NemotronStreaming.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.ondewo.s2t.NemotronStreaming;
  return proto.ondewo.s2t.NemotronStreaming.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.ondewo.s2t.NemotronStreaming} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.ondewo.s2t.NemotronStreaming}
 */
proto.ondewo.s2t.NemotronStreaming.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {string} */ (reader.readString());
      msg.setTritonModelName(value);
      break;
    case 2:
      var value = /** @type {string} */ (reader.readString());
      msg.setTritonModelVersion(value);
      break;
    case 3:
      var value = /** @type {string} */ (reader.readString());
      msg.setOfflineTritonModelName(value);
      break;
    case 4:
      var value = /** @type {string} */ (reader.readString());
      msg.setOfflineTritonModelVersion(value);
      break;
    case 5:
      var value = /** @type {number} */ (reader.readInt64());
      msg.setCheckStatusTimeout(value);
      break;
    case 6:
      var value = /** @type {string} */ (reader.readString());
      msg.setTritonServerHost(value);
      break;
    case 7:
      var value = /** @type {number} */ (reader.readInt64());
      msg.setTritonServerPort(value);
      break;
    case 8:
      var value = /** @type {string} */ (reader.readString());
      msg.setLanguage(value);
      break;
    case 9:
      var value = /** @type {number} */ (reader.readInt64());
      msg.setLookahead(value);
      break;
    case 10:
      var value = /** @type {string} */ (reader.readString());
      msg.setWordTiming(value);
      break;
    case 11:
      var value = /** @type {boolean} */ (reader.readBool());
      msg.setFinalFromOffline(value);
      break;
    case 12:
      var value = /** @type {boolean} */ (reader.readBool());
      msg.setApplyTranscribeNotFinalPeriod(value);
      break;
    case 13:
      var value = /** @type {number} */ (reader.readFloat());
      msg.setRequestTimeoutSeconds(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.ondewo.s2t.NemotronStreaming.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.ondewo.s2t.NemotronStreaming.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.ondewo.s2t.NemotronStreaming} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.NemotronStreaming.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getTritonModelName();
  if (f.length > 0) {
    writer.writeString(
      1,
      f
    );
  }
  f = /** @type {string} */ (jspb.Message.getField(message, 2));
  if (f != null) {
    writer.writeString(
      2,
      f
    );
  }
  f = message.getOfflineTritonModelName();
  if (f.length > 0) {
    writer.writeString(
      3,
      f
    );
  }
  f = /** @type {string} */ (jspb.Message.getField(message, 4));
  if (f != null) {
    writer.writeString(
      4,
      f
    );
  }
  f = /** @type {number} */ (jspb.Message.getField(message, 5));
  if (f != null) {
    writer.writeInt64(
      5,
      f
    );
  }
  f = message.getTritonServerHost();
  if (f.length > 0) {
    writer.writeString(
      6,
      f
    );
  }
  f = /** @type {number} */ (jspb.Message.getField(message, 7));
  if (f != null) {
    writer.writeInt64(
      7,
      f
    );
  }
  f = /** @type {string} */ (jspb.Message.getField(message, 8));
  if (f != null) {
    writer.writeString(
      8,
      f
    );
  }
  f = /** @type {number} */ (jspb.Message.getField(message, 9));
  if (f != null) {
    writer.writeInt64(
      9,
      f
    );
  }
  f = /** @type {string} */ (jspb.Message.getField(message, 10));
  if (f != null) {
    writer.writeString(
      10,
      f
    );
  }
  f = message.getFinalFromOffline();
  if (f) {
    writer.writeBool(
      11,
      f
    );
  }
  f = message.getApplyTranscribeNotFinalPeriod();
  if (f) {
    writer.writeBool(
      12,
      f
    );
  }
  f = /** @type {number} */ (jspb.Message.getField(message, 13));
  if (f != null) {
    writer.writeFloat(
      13,
      f
    );
  }
};


/**
 * optional string triton_model_name = 1;
 * @return {string}
 */
proto.ondewo.s2t.NemotronStreaming.prototype.getTritonModelName = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 1, ""));
};


/**
 * @param {string} value
 * @return {!proto.ondewo.s2t.NemotronStreaming} returns this
 */
proto.ondewo.s2t.NemotronStreaming.prototype.setTritonModelName = function(value) {
  return jspb.Message.setProto3StringField(this, 1, value);
};


/**
 * optional string triton_model_version = 2;
 * @return {string}
 */
proto.ondewo.s2t.NemotronStreaming.prototype.getTritonModelVersion = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 2, ""));
};


/**
 * @param {string} value
 * @return {!proto.ondewo.s2t.NemotronStreaming} returns this
 */
proto.ondewo.s2t.NemotronStreaming.prototype.setTritonModelVersion = function(value) {
  return jspb.Message.setField(this, 2, value);
};


/**
 * Clears the field making it undefined.
 * @return {!proto.ondewo.s2t.NemotronStreaming} returns this
 */
proto.ondewo.s2t.NemotronStreaming.prototype.clearTritonModelVersion = function() {
  return jspb.Message.setField(this, 2, undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.NemotronStreaming.prototype.hasTritonModelVersion = function() {
  return jspb.Message.getField(this, 2) != null;
};


/**
 * optional string offline_triton_model_name = 3;
 * @return {string}
 */
proto.ondewo.s2t.NemotronStreaming.prototype.getOfflineTritonModelName = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 3, ""));
};


/**
 * @param {string} value
 * @return {!proto.ondewo.s2t.NemotronStreaming} returns this
 */
proto.ondewo.s2t.NemotronStreaming.prototype.setOfflineTritonModelName = function(value) {
  return jspb.Message.setProto3StringField(this, 3, value);
};


/**
 * optional string offline_triton_model_version = 4;
 * @return {string}
 */
proto.ondewo.s2t.NemotronStreaming.prototype.getOfflineTritonModelVersion = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 4, ""));
};


/**
 * @param {string} value
 * @return {!proto.ondewo.s2t.NemotronStreaming} returns this
 */
proto.ondewo.s2t.NemotronStreaming.prototype.setOfflineTritonModelVersion = function(value) {
  return jspb.Message.setField(this, 4, value);
};


/**
 * Clears the field making it undefined.
 * @return {!proto.ondewo.s2t.NemotronStreaming} returns this
 */
proto.ondewo.s2t.NemotronStreaming.prototype.clearOfflineTritonModelVersion = function() {
  return jspb.Message.setField(this, 4, undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.NemotronStreaming.prototype.hasOfflineTritonModelVersion = function() {
  return jspb.Message.getField(this, 4) != null;
};


/**
 * optional int64 check_status_timeout = 5;
 * @return {number}
 */
proto.ondewo.s2t.NemotronStreaming.prototype.getCheckStatusTimeout = function() {
  return /** @type {number} */ (jspb.Message.getFieldWithDefault(this, 5, 0));
};


/**
 * @param {number} value
 * @return {!proto.ondewo.s2t.NemotronStreaming} returns this
 */
proto.ondewo.s2t.NemotronStreaming.prototype.setCheckStatusTimeout = function(value) {
  return jspb.Message.setField(this, 5, value);
};


/**
 * Clears the field making it undefined.
 * @return {!proto.ondewo.s2t.NemotronStreaming} returns this
 */
proto.ondewo.s2t.NemotronStreaming.prototype.clearCheckStatusTimeout = function() {
  return jspb.Message.setField(this, 5, undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.NemotronStreaming.prototype.hasCheckStatusTimeout = function() {
  return jspb.Message.getField(this, 5) != null;
};


/**
 * optional string triton_server_host = 6;
 * @return {string}
 */
proto.ondewo.s2t.NemotronStreaming.prototype.getTritonServerHost = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 6, ""));
};


/**
 * @param {string} value
 * @return {!proto.ondewo.s2t.NemotronStreaming} returns this
 */
proto.ondewo.s2t.NemotronStreaming.prototype.setTritonServerHost = function(value) {
  return jspb.Message.setProto3StringField(this, 6, value);
};


/**
 * optional int64 triton_server_port = 7;
 * @return {number}
 */
proto.ondewo.s2t.NemotronStreaming.prototype.getTritonServerPort = function() {
  return /** @type {number} */ (jspb.Message.getFieldWithDefault(this, 7, 0));
};


/**
 * @param {number} value
 * @return {!proto.ondewo.s2t.NemotronStreaming} returns this
 */
proto.ondewo.s2t.NemotronStreaming.prototype.setTritonServerPort = function(value) {
  return jspb.Message.setField(this, 7, value);
};


/**
 * Clears the field making it undefined.
 * @return {!proto.ondewo.s2t.NemotronStreaming} returns this
 */
proto.ondewo.s2t.NemotronStreaming.prototype.clearTritonServerPort = function() {
  return jspb.Message.setField(this, 7, undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.NemotronStreaming.prototype.hasTritonServerPort = function() {
  return jspb.Message.getField(this, 7) != null;
};


/**
 * optional string language = 8;
 * @return {string}
 */
proto.ondewo.s2t.NemotronStreaming.prototype.getLanguage = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 8, ""));
};


/**
 * @param {string} value
 * @return {!proto.ondewo.s2t.NemotronStreaming} returns this
 */
proto.ondewo.s2t.NemotronStreaming.prototype.setLanguage = function(value) {
  return jspb.Message.setField(this, 8, value);
};


/**
 * Clears the field making it undefined.
 * @return {!proto.ondewo.s2t.NemotronStreaming} returns this
 */
proto.ondewo.s2t.NemotronStreaming.prototype.clearLanguage = function() {
  return jspb.Message.setField(this, 8, undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.NemotronStreaming.prototype.hasLanguage = function() {
  return jspb.Message.getField(this, 8) != null;
};


/**
 * optional int64 lookahead = 9;
 * @return {number}
 */
proto.ondewo.s2t.NemotronStreaming.prototype.getLookahead = function() {
  return /** @type {number} */ (jspb.Message.getFieldWithDefault(this, 9, 0));
};


/**
 * @param {number} value
 * @return {!proto.ondewo.s2t.NemotronStreaming} returns this
 */
proto.ondewo.s2t.NemotronStreaming.prototype.setLookahead = function(value) {
  return jspb.Message.setField(this, 9, value);
};


/**
 * Clears the field making it undefined.
 * @return {!proto.ondewo.s2t.NemotronStreaming} returns this
 */
proto.ondewo.s2t.NemotronStreaming.prototype.clearLookahead = function() {
  return jspb.Message.setField(this, 9, undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.NemotronStreaming.prototype.hasLookahead = function() {
  return jspb.Message.getField(this, 9) != null;
};


/**
 * optional string word_timing = 10;
 * @return {string}
 */
proto.ondewo.s2t.NemotronStreaming.prototype.getWordTiming = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 10, ""));
};


/**
 * @param {string} value
 * @return {!proto.ondewo.s2t.NemotronStreaming} returns this
 */
proto.ondewo.s2t.NemotronStreaming.prototype.setWordTiming = function(value) {
  return jspb.Message.setField(this, 10, value);
};


/**
 * Clears the field making it undefined.
 * @return {!proto.ondewo.s2t.NemotronStreaming} returns this
 */
proto.ondewo.s2t.NemotronStreaming.prototype.clearWordTiming = function() {
  return jspb.Message.setField(this, 10, undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.NemotronStreaming.prototype.hasWordTiming = function() {
  return jspb.Message.getField(this, 10) != null;
};


/**
 * optional bool final_from_offline = 11;
 * @return {boolean}
 */
proto.ondewo.s2t.NemotronStreaming.prototype.getFinalFromOffline = function() {
  return /** @type {boolean} */ (jspb.Message.getBooleanFieldWithDefault(this, 11, false));
};


/**
 * @param {boolean} value
 * @return {!proto.ondewo.s2t.NemotronStreaming} returns this
 */
proto.ondewo.s2t.NemotronStreaming.prototype.setFinalFromOffline = function(value) {
  return jspb.Message.setProto3BooleanField(this, 11, value);
};


/**
 * optional bool apply_transcribe_not_final_period = 12;
 * @return {boolean}
 */
proto.ondewo.s2t.NemotronStreaming.prototype.getApplyTranscribeNotFinalPeriod = function() {
  return /** @type {boolean} */ (jspb.Message.getBooleanFieldWithDefault(this, 12, false));
};


/**
 * @param {boolean} value
 * @return {!proto.ondewo.s2t.NemotronStreaming} returns this
 */
proto.ondewo.s2t.NemotronStreaming.prototype.setApplyTranscribeNotFinalPeriod = function(value) {
  return jspb.Message.setProto3BooleanField(this, 12, value);
};


/**
 * optional float request_timeout_seconds = 13;
 * @return {number}
 */
proto.ondewo.s2t.NemotronStreaming.prototype.getRequestTimeoutSeconds = function() {
  return /** @type {number} */ (jspb.Message.getFloatingPointFieldWithDefault(this, 13, 0.0));
};


/**
 * @param {number} value
 * @return {!proto.ondewo.s2t.NemotronStreaming} returns this
 */
proto.ondewo.s2t.NemotronStreaming.prototype.setRequestTimeoutSeconds = function(value) {
  return jspb.Message.setField(this, 13, value);
};


/**
 * Clears the field making it undefined.
 * @return {!proto.ondewo.s2t.NemotronStreaming} returns this
 */
proto.ondewo.s2t.NemotronStreaming.prototype.clearRequestTimeoutSeconds = function() {
  return jspb.Message.setField(this, 13, undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.NemotronStreaming.prototype.hasRequestTimeoutSeconds = function() {
  return jspb.Message.getField(this, 13) != null;
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.ondewo.s2t.PtFiles.prototype.toObject = function(opt_includeInstance) {
  return proto.ondewo.s2t.PtFiles.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.ondewo.s2t.PtFiles} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.PtFiles.toObject = function(includeInstance, msg) {
  var f, obj = {
path: jspb.Message.getFieldWithDefault(msg, 1, ""),
step: jspb.Message.getFieldWithDefault(msg, 2, "")
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.ondewo.s2t.PtFiles}
 */
proto.ondewo.s2t.PtFiles.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.ondewo.s2t.PtFiles;
  return proto.ondewo.s2t.PtFiles.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.ondewo.s2t.PtFiles} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.ondewo.s2t.PtFiles}
 */
proto.ondewo.s2t.PtFiles.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {string} */ (reader.readString());
      msg.setPath(value);
      break;
    case 2:
      var value = /** @type {string} */ (reader.readString());
      msg.setStep(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.ondewo.s2t.PtFiles.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.ondewo.s2t.PtFiles.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.ondewo.s2t.PtFiles} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.PtFiles.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getPath();
  if (f.length > 0) {
    writer.writeString(
      1,
      f
    );
  }
  f = message.getStep();
  if (f.length > 0) {
    writer.writeString(
      2,
      f
    );
  }
};


/**
 * optional string path = 1;
 * @return {string}
 */
proto.ondewo.s2t.PtFiles.prototype.getPath = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 1, ""));
};


/**
 * @param {string} value
 * @return {!proto.ondewo.s2t.PtFiles} returns this
 */
proto.ondewo.s2t.PtFiles.prototype.setPath = function(value) {
  return jspb.Message.setProto3StringField(this, 1, value);
};


/**
 * optional string step = 2;
 * @return {string}
 */
proto.ondewo.s2t.PtFiles.prototype.getStep = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 2, ""));
};


/**
 * @param {string} value
 * @return {!proto.ondewo.s2t.PtFiles} returns this
 */
proto.ondewo.s2t.PtFiles.prototype.setStep = function(value) {
  return jspb.Message.setProto3StringField(this, 2, value);
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.ondewo.s2t.CkptFile.prototype.toObject = function(opt_includeInstance) {
  return proto.ondewo.s2t.CkptFile.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.ondewo.s2t.CkptFile} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.CkptFile.toObject = function(includeInstance, msg) {
  var f, obj = {
path: jspb.Message.getFieldWithDefault(msg, 1, "")
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.ondewo.s2t.CkptFile}
 */
proto.ondewo.s2t.CkptFile.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.ondewo.s2t.CkptFile;
  return proto.ondewo.s2t.CkptFile.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.ondewo.s2t.CkptFile} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.ondewo.s2t.CkptFile}
 */
proto.ondewo.s2t.CkptFile.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {string} */ (reader.readString());
      msg.setPath(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.ondewo.s2t.CkptFile.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.ondewo.s2t.CkptFile.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.ondewo.s2t.CkptFile} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.CkptFile.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getPath();
  if (f.length > 0) {
    writer.writeString(
      1,
      f
    );
  }
};


/**
 * optional string path = 1;
 * @return {string}
 */
proto.ondewo.s2t.CkptFile.prototype.getPath = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 1, ""));
};


/**
 * @param {string} value
 * @return {!proto.ondewo.s2t.CkptFile} returns this
 */
proto.ondewo.s2t.CkptFile.prototype.setPath = function(value) {
  return jspb.Message.setProto3StringField(this, 1, value);
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.ondewo.s2t.LanguageModels.prototype.toObject = function(opt_includeInstance) {
  return proto.ondewo.s2t.LanguageModels.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.ondewo.s2t.LanguageModels} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.LanguageModels.toObject = function(includeInstance, msg) {
  var f, obj = {
path: jspb.Message.getFieldWithDefault(msg, 1, ""),
beamSize: jspb.Message.getFieldWithDefault(msg, 2, 0),
defaultLm: jspb.Message.getFieldWithDefault(msg, 3, ""),
beamSearchScorerAlpha: jspb.Message.getFloatingPointFieldWithDefault(msg, 4, 0.0),
beamSearchScorerBeta: jspb.Message.getFloatingPointFieldWithDefault(msg, 5, 0.0)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.ondewo.s2t.LanguageModels}
 */
proto.ondewo.s2t.LanguageModels.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.ondewo.s2t.LanguageModels;
  return proto.ondewo.s2t.LanguageModels.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.ondewo.s2t.LanguageModels} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.ondewo.s2t.LanguageModels}
 */
proto.ondewo.s2t.LanguageModels.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {string} */ (reader.readString());
      msg.setPath(value);
      break;
    case 2:
      var value = /** @type {number} */ (reader.readInt64());
      msg.setBeamSize(value);
      break;
    case 3:
      var value = /** @type {string} */ (reader.readString());
      msg.setDefaultLm(value);
      break;
    case 4:
      var value = /** @type {number} */ (reader.readFloat());
      msg.setBeamSearchScorerAlpha(value);
      break;
    case 5:
      var value = /** @type {number} */ (reader.readFloat());
      msg.setBeamSearchScorerBeta(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.ondewo.s2t.LanguageModels.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.ondewo.s2t.LanguageModels.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.ondewo.s2t.LanguageModels} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.LanguageModels.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getPath();
  if (f.length > 0) {
    writer.writeString(
      1,
      f
    );
  }
  f = message.getBeamSize();
  if (f !== 0) {
    writer.writeInt64(
      2,
      f
    );
  }
  f = message.getDefaultLm();
  if (f.length > 0) {
    writer.writeString(
      3,
      f
    );
  }
  f = message.getBeamSearchScorerAlpha();
  if (f !== 0.0) {
    writer.writeFloat(
      4,
      f
    );
  }
  f = message.getBeamSearchScorerBeta();
  if (f !== 0.0) {
    writer.writeFloat(
      5,
      f
    );
  }
};


/**
 * optional string path = 1;
 * @return {string}
 */
proto.ondewo.s2t.LanguageModels.prototype.getPath = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 1, ""));
};


/**
 * @param {string} value
 * @return {!proto.ondewo.s2t.LanguageModels} returns this
 */
proto.ondewo.s2t.LanguageModels.prototype.setPath = function(value) {
  return jspb.Message.setProto3StringField(this, 1, value);
};


/**
 * optional int64 beam_size = 2;
 * @return {number}
 */
proto.ondewo.s2t.LanguageModels.prototype.getBeamSize = function() {
  return /** @type {number} */ (jspb.Message.getFieldWithDefault(this, 2, 0));
};


/**
 * @param {number} value
 * @return {!proto.ondewo.s2t.LanguageModels} returns this
 */
proto.ondewo.s2t.LanguageModels.prototype.setBeamSize = function(value) {
  return jspb.Message.setProto3IntField(this, 2, value);
};


/**
 * optional string default_lm = 3;
 * @return {string}
 */
proto.ondewo.s2t.LanguageModels.prototype.getDefaultLm = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 3, ""));
};


/**
 * @param {string} value
 * @return {!proto.ondewo.s2t.LanguageModels} returns this
 */
proto.ondewo.s2t.LanguageModels.prototype.setDefaultLm = function(value) {
  return jspb.Message.setProto3StringField(this, 3, value);
};


/**
 * optional float beam_search_scorer_alpha = 4;
 * @return {number}
 */
proto.ondewo.s2t.LanguageModels.prototype.getBeamSearchScorerAlpha = function() {
  return /** @type {number} */ (jspb.Message.getFloatingPointFieldWithDefault(this, 4, 0.0));
};


/**
 * @param {number} value
 * @return {!proto.ondewo.s2t.LanguageModels} returns this
 */
proto.ondewo.s2t.LanguageModels.prototype.setBeamSearchScorerAlpha = function(value) {
  return jspb.Message.setProto3FloatField(this, 4, value);
};


/**
 * optional float beam_search_scorer_beta = 5;
 * @return {number}
 */
proto.ondewo.s2t.LanguageModels.prototype.getBeamSearchScorerBeta = function() {
  return /** @type {number} */ (jspb.Message.getFloatingPointFieldWithDefault(this, 5, 0.0));
};


/**
 * @param {number} value
 * @return {!proto.ondewo.s2t.LanguageModels} returns this
 */
proto.ondewo.s2t.LanguageModels.prototype.setBeamSearchScorerBeta = function(value) {
  return jspb.Message.setProto3FloatField(this, 5, value);
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.ondewo.s2t.StreamingServer.prototype.toObject = function(opt_includeInstance) {
  return proto.ondewo.s2t.StreamingServer.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.ondewo.s2t.StreamingServer} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.StreamingServer.toObject = function(includeInstance, msg) {
  var f, obj = {
host: jspb.Message.getFieldWithDefault(msg, 1, ""),
port: jspb.Message.getFieldWithDefault(msg, 2, 0),
outputStyle: jspb.Message.getFieldWithDefault(msg, 3, ""),
streamingSpeechRecognition: (f = msg.getStreamingSpeechRecognition()) && proto.ondewo.s2t.StreamingSpeechRecognition.toObject(includeInstance, f)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.ondewo.s2t.StreamingServer}
 */
proto.ondewo.s2t.StreamingServer.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.ondewo.s2t.StreamingServer;
  return proto.ondewo.s2t.StreamingServer.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.ondewo.s2t.StreamingServer} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.ondewo.s2t.StreamingServer}
 */
proto.ondewo.s2t.StreamingServer.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {string} */ (reader.readString());
      msg.setHost(value);
      break;
    case 2:
      var value = /** @type {number} */ (reader.readInt64());
      msg.setPort(value);
      break;
    case 3:
      var value = /** @type {string} */ (reader.readString());
      msg.setOutputStyle(value);
      break;
    case 4:
      var value = new proto.ondewo.s2t.StreamingSpeechRecognition;
      reader.readMessage(value,proto.ondewo.s2t.StreamingSpeechRecognition.deserializeBinaryFromReader);
      msg.setStreamingSpeechRecognition(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.ondewo.s2t.StreamingServer.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.ondewo.s2t.StreamingServer.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.ondewo.s2t.StreamingServer} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.StreamingServer.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getHost();
  if (f.length > 0) {
    writer.writeString(
      1,
      f
    );
  }
  f = message.getPort();
  if (f !== 0) {
    writer.writeInt64(
      2,
      f
    );
  }
  f = message.getOutputStyle();
  if (f.length > 0) {
    writer.writeString(
      3,
      f
    );
  }
  f = message.getStreamingSpeechRecognition();
  if (f != null) {
    writer.writeMessage(
      4,
      f,
      proto.ondewo.s2t.StreamingSpeechRecognition.serializeBinaryToWriter
    );
  }
};


/**
 * optional string host = 1;
 * @return {string}
 */
proto.ondewo.s2t.StreamingServer.prototype.getHost = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 1, ""));
};


/**
 * @param {string} value
 * @return {!proto.ondewo.s2t.StreamingServer} returns this
 */
proto.ondewo.s2t.StreamingServer.prototype.setHost = function(value) {
  return jspb.Message.setProto3StringField(this, 1, value);
};


/**
 * optional int64 port = 2;
 * @return {number}
 */
proto.ondewo.s2t.StreamingServer.prototype.getPort = function() {
  return /** @type {number} */ (jspb.Message.getFieldWithDefault(this, 2, 0));
};


/**
 * @param {number} value
 * @return {!proto.ondewo.s2t.StreamingServer} returns this
 */
proto.ondewo.s2t.StreamingServer.prototype.setPort = function(value) {
  return jspb.Message.setProto3IntField(this, 2, value);
};


/**
 * optional string output_style = 3;
 * @return {string}
 */
proto.ondewo.s2t.StreamingServer.prototype.getOutputStyle = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 3, ""));
};


/**
 * @param {string} value
 * @return {!proto.ondewo.s2t.StreamingServer} returns this
 */
proto.ondewo.s2t.StreamingServer.prototype.setOutputStyle = function(value) {
  return jspb.Message.setProto3StringField(this, 3, value);
};


/**
 * optional StreamingSpeechRecognition streaming_speech_recognition = 4;
 * @return {?proto.ondewo.s2t.StreamingSpeechRecognition}
 */
proto.ondewo.s2t.StreamingServer.prototype.getStreamingSpeechRecognition = function() {
  return /** @type{?proto.ondewo.s2t.StreamingSpeechRecognition} */ (
    jspb.Message.getWrapperField(this, proto.ondewo.s2t.StreamingSpeechRecognition, 4));
};


/**
 * @param {?proto.ondewo.s2t.StreamingSpeechRecognition|undefined} value
 * @return {!proto.ondewo.s2t.StreamingServer} returns this
*/
proto.ondewo.s2t.StreamingServer.prototype.setStreamingSpeechRecognition = function(value) {
  return jspb.Message.setWrapperField(this, 4, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.ondewo.s2t.StreamingServer} returns this
 */
proto.ondewo.s2t.StreamingServer.prototype.clearStreamingSpeechRecognition = function() {
  return this.setStreamingSpeechRecognition(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.StreamingServer.prototype.hasStreamingSpeechRecognition = function() {
  return jspb.Message.getField(this, 4) != null;
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.ondewo.s2t.StreamingSpeechRecognition.prototype.toObject = function(opt_includeInstance) {
  return proto.ondewo.s2t.StreamingSpeechRecognition.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.ondewo.s2t.StreamingSpeechRecognition} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.StreamingSpeechRecognition.toObject = function(includeInstance, msg) {
  var f, obj = {
transcribeNotFinal: (f = jspb.Message.getBooleanField(msg, 1)) == null ? undefined : f,
decodingMethod: jspb.Message.getFieldWithDefault(msg, 2, ""),
samplingRate: jspb.Message.getFieldWithDefault(msg, 3, 0),
minAudioChunkSize: jspb.Message.getFieldWithDefault(msg, 4, 0),
nextChunkTimeout: jspb.Message.getFloatingPointFieldWithDefault(msg, 5, 0.0),
turnDetection: (f = msg.getTurnDetection()) && proto.ondewo.s2t.TurnDetectionOptions.toObject(includeInstance, f),
transcribeNotFinalPeriodSeconds: (f = jspb.Message.getOptionalFloatingPointField(msg, 7)) == null ? undefined : f
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.ondewo.s2t.StreamingSpeechRecognition}
 */
proto.ondewo.s2t.StreamingSpeechRecognition.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.ondewo.s2t.StreamingSpeechRecognition;
  return proto.ondewo.s2t.StreamingSpeechRecognition.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.ondewo.s2t.StreamingSpeechRecognition} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.ondewo.s2t.StreamingSpeechRecognition}
 */
proto.ondewo.s2t.StreamingSpeechRecognition.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {boolean} */ (reader.readBool());
      msg.setTranscribeNotFinal(value);
      break;
    case 2:
      var value = /** @type {string} */ (reader.readString());
      msg.setDecodingMethod(value);
      break;
    case 3:
      var value = /** @type {number} */ (reader.readInt64());
      msg.setSamplingRate(value);
      break;
    case 4:
      var value = /** @type {number} */ (reader.readInt64());
      msg.setMinAudioChunkSize(value);
      break;
    case 5:
      var value = /** @type {number} */ (reader.readFloat());
      msg.setNextChunkTimeout(value);
      break;
    case 6:
      var value = new proto.ondewo.s2t.TurnDetectionOptions;
      reader.readMessage(value,proto.ondewo.s2t.TurnDetectionOptions.deserializeBinaryFromReader);
      msg.setTurnDetection(value);
      break;
    case 7:
      var value = /** @type {number} */ (reader.readFloat());
      msg.setTranscribeNotFinalPeriodSeconds(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.ondewo.s2t.StreamingSpeechRecognition.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.ondewo.s2t.StreamingSpeechRecognition.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.ondewo.s2t.StreamingSpeechRecognition} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.StreamingSpeechRecognition.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = /** @type {boolean} */ (jspb.Message.getField(message, 1));
  if (f != null) {
    writer.writeBool(
      1,
      f
    );
  }
  f = message.getDecodingMethod();
  if (f.length > 0) {
    writer.writeString(
      2,
      f
    );
  }
  f = message.getSamplingRate();
  if (f !== 0) {
    writer.writeInt64(
      3,
      f
    );
  }
  f = message.getMinAudioChunkSize();
  if (f !== 0) {
    writer.writeInt64(
      4,
      f
    );
  }
  f = message.getNextChunkTimeout();
  if (f !== 0.0) {
    writer.writeFloat(
      5,
      f
    );
  }
  f = message.getTurnDetection();
  if (f != null) {
    writer.writeMessage(
      6,
      f,
      proto.ondewo.s2t.TurnDetectionOptions.serializeBinaryToWriter
    );
  }
  f = /** @type {number} */ (jspb.Message.getField(message, 7));
  if (f != null) {
    writer.writeFloat(
      7,
      f
    );
  }
};


/**
 * optional bool transcribe_not_final = 1;
 * @return {boolean}
 */
proto.ondewo.s2t.StreamingSpeechRecognition.prototype.getTranscribeNotFinal = function() {
  return /** @type {boolean} */ (jspb.Message.getBooleanFieldWithDefault(this, 1, false));
};


/**
 * @param {boolean} value
 * @return {!proto.ondewo.s2t.StreamingSpeechRecognition} returns this
 */
proto.ondewo.s2t.StreamingSpeechRecognition.prototype.setTranscribeNotFinal = function(value) {
  return jspb.Message.setField(this, 1, value);
};


/**
 * Clears the field making it undefined.
 * @return {!proto.ondewo.s2t.StreamingSpeechRecognition} returns this
 */
proto.ondewo.s2t.StreamingSpeechRecognition.prototype.clearTranscribeNotFinal = function() {
  return jspb.Message.setField(this, 1, undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.StreamingSpeechRecognition.prototype.hasTranscribeNotFinal = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional string decoding_method = 2;
 * @return {string}
 */
proto.ondewo.s2t.StreamingSpeechRecognition.prototype.getDecodingMethod = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 2, ""));
};


/**
 * @param {string} value
 * @return {!proto.ondewo.s2t.StreamingSpeechRecognition} returns this
 */
proto.ondewo.s2t.StreamingSpeechRecognition.prototype.setDecodingMethod = function(value) {
  return jspb.Message.setProto3StringField(this, 2, value);
};


/**
 * optional int64 sampling_rate = 3;
 * @return {number}
 */
proto.ondewo.s2t.StreamingSpeechRecognition.prototype.getSamplingRate = function() {
  return /** @type {number} */ (jspb.Message.getFieldWithDefault(this, 3, 0));
};


/**
 * @param {number} value
 * @return {!proto.ondewo.s2t.StreamingSpeechRecognition} returns this
 */
proto.ondewo.s2t.StreamingSpeechRecognition.prototype.setSamplingRate = function(value) {
  return jspb.Message.setProto3IntField(this, 3, value);
};


/**
 * optional int64 min_audio_chunk_size = 4;
 * @return {number}
 */
proto.ondewo.s2t.StreamingSpeechRecognition.prototype.getMinAudioChunkSize = function() {
  return /** @type {number} */ (jspb.Message.getFieldWithDefault(this, 4, 0));
};


/**
 * @param {number} value
 * @return {!proto.ondewo.s2t.StreamingSpeechRecognition} returns this
 */
proto.ondewo.s2t.StreamingSpeechRecognition.prototype.setMinAudioChunkSize = function(value) {
  return jspb.Message.setProto3IntField(this, 4, value);
};


/**
 * optional float next_chunk_timeout = 5;
 * @return {number}
 */
proto.ondewo.s2t.StreamingSpeechRecognition.prototype.getNextChunkTimeout = function() {
  return /** @type {number} */ (jspb.Message.getFloatingPointFieldWithDefault(this, 5, 0.0));
};


/**
 * @param {number} value
 * @return {!proto.ondewo.s2t.StreamingSpeechRecognition} returns this
 */
proto.ondewo.s2t.StreamingSpeechRecognition.prototype.setNextChunkTimeout = function(value) {
  return jspb.Message.setProto3FloatField(this, 5, value);
};


/**
 * optional TurnDetectionOptions turn_detection = 6;
 * @return {?proto.ondewo.s2t.TurnDetectionOptions}
 */
proto.ondewo.s2t.StreamingSpeechRecognition.prototype.getTurnDetection = function() {
  return /** @type{?proto.ondewo.s2t.TurnDetectionOptions} */ (
    jspb.Message.getWrapperField(this, proto.ondewo.s2t.TurnDetectionOptions, 6));
};


/**
 * @param {?proto.ondewo.s2t.TurnDetectionOptions|undefined} value
 * @return {!proto.ondewo.s2t.StreamingSpeechRecognition} returns this
*/
proto.ondewo.s2t.StreamingSpeechRecognition.prototype.setTurnDetection = function(value) {
  return jspb.Message.setWrapperField(this, 6, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.ondewo.s2t.StreamingSpeechRecognition} returns this
 */
proto.ondewo.s2t.StreamingSpeechRecognition.prototype.clearTurnDetection = function() {
  return this.setTurnDetection(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.StreamingSpeechRecognition.prototype.hasTurnDetection = function() {
  return jspb.Message.getField(this, 6) != null;
};


/**
 * optional float transcribe_not_final_period_seconds = 7;
 * @return {number}
 */
proto.ondewo.s2t.StreamingSpeechRecognition.prototype.getTranscribeNotFinalPeriodSeconds = function() {
  return /** @type {number} */ (jspb.Message.getFloatingPointFieldWithDefault(this, 7, 0.0));
};


/**
 * @param {number} value
 * @return {!proto.ondewo.s2t.StreamingSpeechRecognition} returns this
 */
proto.ondewo.s2t.StreamingSpeechRecognition.prototype.setTranscribeNotFinalPeriodSeconds = function(value) {
  return jspb.Message.setField(this, 7, value);
};


/**
 * Clears the field making it undefined.
 * @return {!proto.ondewo.s2t.StreamingSpeechRecognition} returns this
 */
proto.ondewo.s2t.StreamingSpeechRecognition.prototype.clearTranscribeNotFinalPeriodSeconds = function() {
  return jspb.Message.setField(this, 7, undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.StreamingSpeechRecognition.prototype.hasTranscribeNotFinalPeriodSeconds = function() {
  return jspb.Message.getField(this, 7) != null;
};



/**
 * Oneof group definitions for this message. Each group defines the field
 * numbers belonging to that group. When of these fields' value is set, all
 * other fields in the group are cleared. During deserialization, if multiple
 * fields are encountered for a group, only the last value seen will be kept.
 * @private {!Array<!Array<number>>}
 * @const
 */
proto.ondewo.s2t.TurnDetectionOptions.oneofGroups_ = [[8,9,10,11,12]];

/**
 * @enum {number}
 */
proto.ondewo.s2t.TurnDetectionOptions.OneofTurnDetectorCase = {
  ONEOF_TURN_DETECTOR_NOT_SET: 0,
  TURN_DETECTION_CHAT_LLM_OPTIONS: 8,
  TURN_DETECTION_END_OF_UTTERANCE_LLM_OPTIONS: 9,
  TURN_DETECTION_ONDEWO_DE_OPTIONS: 10,
  TURN_DETECTION_ONDEWO_DE_FUSION_OPTIONS: 11,
  TURN_DETECTION_PIPECAT_SMART_TURN_OPTIONS: 12
};

/**
 * @return {proto.ondewo.s2t.TurnDetectionOptions.OneofTurnDetectorCase}
 */
proto.ondewo.s2t.TurnDetectionOptions.prototype.getOneofTurnDetectorCase = function() {
  return /** @type {proto.ondewo.s2t.TurnDetectionOptions.OneofTurnDetectorCase} */(jspb.Message.computeOneofCase(this, proto.ondewo.s2t.TurnDetectionOptions.oneofGroups_[0]));
};



if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.ondewo.s2t.TurnDetectionOptions.prototype.toObject = function(opt_includeInstance) {
  return proto.ondewo.s2t.TurnDetectionOptions.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.ondewo.s2t.TurnDetectionOptions} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.TurnDetectionOptions.toObject = function(includeInstance, msg) {
  var f, obj = {
active: (f = jspb.Message.getBooleanField(msg, 1)) == null ? undefined : f,
fullUtteranceDeployment: (f = jspb.Message.getBooleanField(msg, 2)) == null ? undefined : f,
turnDetectionSystemPrompt: (f = jspb.Message.getField(msg, 3)) == null ? undefined : f,
turnDetectionUserPrompt: (f = jspb.Message.getField(msg, 4)) == null ? undefined : f,
turnDetectionLlmOpenaiOptions: (f = msg.getTurnDetectionLlmOpenaiOptions()) && proto.ondewo.s2t.OpenaiLlmOptions.toObject(includeInstance, f),
incompleteMaxSilenceSeconds: (f = jspb.Message.getOptionalFloatingPointField(msg, 6)) == null ? undefined : f,
turnDetectionConversationContext: (f = msg.getTurnDetectionConversationContext()) && proto.ondewo.s2t.TurnDetectionConversationContext.toObject(includeInstance, f),
turnDetectionChatLlmOptions: (f = msg.getTurnDetectionChatLlmOptions()) && proto.ondewo.s2t.TurnDetectionChatLlmOptions.toObject(includeInstance, f),
turnDetectionEndOfUtteranceLlmOptions: (f = msg.getTurnDetectionEndOfUtteranceLlmOptions()) && proto.ondewo.s2t.TurnDetectionEndOfUtteranceLlmOptions.toObject(includeInstance, f),
turnDetectionOndewoDeOptions: (f = msg.getTurnDetectionOndewoDeOptions()) && proto.ondewo.s2t.TurnDetectionOndewoDeOptions.toObject(includeInstance, f),
turnDetectionOndewoDeFusionOptions: (f = msg.getTurnDetectionOndewoDeFusionOptions()) && proto.ondewo.s2t.TurnDetectionOndewoDeFusionOptions.toObject(includeInstance, f),
turnDetectionPipecatSmartTurnOptions: (f = msg.getTurnDetectionPipecatSmartTurnOptions()) && proto.ondewo.s2t.TurnDetectionPipecatSmartTurnOptions.toObject(includeInstance, f)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.ondewo.s2t.TurnDetectionOptions}
 */
proto.ondewo.s2t.TurnDetectionOptions.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.ondewo.s2t.TurnDetectionOptions;
  return proto.ondewo.s2t.TurnDetectionOptions.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.ondewo.s2t.TurnDetectionOptions} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.ondewo.s2t.TurnDetectionOptions}
 */
proto.ondewo.s2t.TurnDetectionOptions.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {boolean} */ (reader.readBool());
      msg.setActive(value);
      break;
    case 2:
      var value = /** @type {boolean} */ (reader.readBool());
      msg.setFullUtteranceDeployment(value);
      break;
    case 3:
      var value = /** @type {string} */ (reader.readString());
      msg.setTurnDetectionSystemPrompt(value);
      break;
    case 4:
      var value = /** @type {string} */ (reader.readString());
      msg.setTurnDetectionUserPrompt(value);
      break;
    case 5:
      var value = new proto.ondewo.s2t.OpenaiLlmOptions;
      reader.readMessage(value,proto.ondewo.s2t.OpenaiLlmOptions.deserializeBinaryFromReader);
      msg.setTurnDetectionLlmOpenaiOptions(value);
      break;
    case 6:
      var value = /** @type {number} */ (reader.readFloat());
      msg.setIncompleteMaxSilenceSeconds(value);
      break;
    case 7:
      var value = new proto.ondewo.s2t.TurnDetectionConversationContext;
      reader.readMessage(value,proto.ondewo.s2t.TurnDetectionConversationContext.deserializeBinaryFromReader);
      msg.setTurnDetectionConversationContext(value);
      break;
    case 8:
      var value = new proto.ondewo.s2t.TurnDetectionChatLlmOptions;
      reader.readMessage(value,proto.ondewo.s2t.TurnDetectionChatLlmOptions.deserializeBinaryFromReader);
      msg.setTurnDetectionChatLlmOptions(value);
      break;
    case 9:
      var value = new proto.ondewo.s2t.TurnDetectionEndOfUtteranceLlmOptions;
      reader.readMessage(value,proto.ondewo.s2t.TurnDetectionEndOfUtteranceLlmOptions.deserializeBinaryFromReader);
      msg.setTurnDetectionEndOfUtteranceLlmOptions(value);
      break;
    case 10:
      var value = new proto.ondewo.s2t.TurnDetectionOndewoDeOptions;
      reader.readMessage(value,proto.ondewo.s2t.TurnDetectionOndewoDeOptions.deserializeBinaryFromReader);
      msg.setTurnDetectionOndewoDeOptions(value);
      break;
    case 11:
      var value = new proto.ondewo.s2t.TurnDetectionOndewoDeFusionOptions;
      reader.readMessage(value,proto.ondewo.s2t.TurnDetectionOndewoDeFusionOptions.deserializeBinaryFromReader);
      msg.setTurnDetectionOndewoDeFusionOptions(value);
      break;
    case 12:
      var value = new proto.ondewo.s2t.TurnDetectionPipecatSmartTurnOptions;
      reader.readMessage(value,proto.ondewo.s2t.TurnDetectionPipecatSmartTurnOptions.deserializeBinaryFromReader);
      msg.setTurnDetectionPipecatSmartTurnOptions(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.ondewo.s2t.TurnDetectionOptions.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.ondewo.s2t.TurnDetectionOptions.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.ondewo.s2t.TurnDetectionOptions} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.TurnDetectionOptions.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = /** @type {boolean} */ (jspb.Message.getField(message, 1));
  if (f != null) {
    writer.writeBool(
      1,
      f
    );
  }
  f = /** @type {boolean} */ (jspb.Message.getField(message, 2));
  if (f != null) {
    writer.writeBool(
      2,
      f
    );
  }
  f = /** @type {string} */ (jspb.Message.getField(message, 3));
  if (f != null) {
    writer.writeString(
      3,
      f
    );
  }
  f = /** @type {string} */ (jspb.Message.getField(message, 4));
  if (f != null) {
    writer.writeString(
      4,
      f
    );
  }
  f = message.getTurnDetectionLlmOpenaiOptions();
  if (f != null) {
    writer.writeMessage(
      5,
      f,
      proto.ondewo.s2t.OpenaiLlmOptions.serializeBinaryToWriter
    );
  }
  f = /** @type {number} */ (jspb.Message.getField(message, 6));
  if (f != null) {
    writer.writeFloat(
      6,
      f
    );
  }
  f = message.getTurnDetectionConversationContext();
  if (f != null) {
    writer.writeMessage(
      7,
      f,
      proto.ondewo.s2t.TurnDetectionConversationContext.serializeBinaryToWriter
    );
  }
  f = message.getTurnDetectionChatLlmOptions();
  if (f != null) {
    writer.writeMessage(
      8,
      f,
      proto.ondewo.s2t.TurnDetectionChatLlmOptions.serializeBinaryToWriter
    );
  }
  f = message.getTurnDetectionEndOfUtteranceLlmOptions();
  if (f != null) {
    writer.writeMessage(
      9,
      f,
      proto.ondewo.s2t.TurnDetectionEndOfUtteranceLlmOptions.serializeBinaryToWriter
    );
  }
  f = message.getTurnDetectionOndewoDeOptions();
  if (f != null) {
    writer.writeMessage(
      10,
      f,
      proto.ondewo.s2t.TurnDetectionOndewoDeOptions.serializeBinaryToWriter
    );
  }
  f = message.getTurnDetectionOndewoDeFusionOptions();
  if (f != null) {
    writer.writeMessage(
      11,
      f,
      proto.ondewo.s2t.TurnDetectionOndewoDeFusionOptions.serializeBinaryToWriter
    );
  }
  f = message.getTurnDetectionPipecatSmartTurnOptions();
  if (f != null) {
    writer.writeMessage(
      12,
      f,
      proto.ondewo.s2t.TurnDetectionPipecatSmartTurnOptions.serializeBinaryToWriter
    );
  }
};


/**
 * optional bool active = 1;
 * @return {boolean}
 */
proto.ondewo.s2t.TurnDetectionOptions.prototype.getActive = function() {
  return /** @type {boolean} */ (jspb.Message.getBooleanFieldWithDefault(this, 1, false));
};


/**
 * @param {boolean} value
 * @return {!proto.ondewo.s2t.TurnDetectionOptions} returns this
 */
proto.ondewo.s2t.TurnDetectionOptions.prototype.setActive = function(value) {
  return jspb.Message.setField(this, 1, value);
};


/**
 * Clears the field making it undefined.
 * @return {!proto.ondewo.s2t.TurnDetectionOptions} returns this
 */
proto.ondewo.s2t.TurnDetectionOptions.prototype.clearActive = function() {
  return jspb.Message.setField(this, 1, undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.TurnDetectionOptions.prototype.hasActive = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional bool full_utterance_deployment = 2;
 * @return {boolean}
 */
proto.ondewo.s2t.TurnDetectionOptions.prototype.getFullUtteranceDeployment = function() {
  return /** @type {boolean} */ (jspb.Message.getBooleanFieldWithDefault(this, 2, false));
};


/**
 * @param {boolean} value
 * @return {!proto.ondewo.s2t.TurnDetectionOptions} returns this
 */
proto.ondewo.s2t.TurnDetectionOptions.prototype.setFullUtteranceDeployment = function(value) {
  return jspb.Message.setField(this, 2, value);
};


/**
 * Clears the field making it undefined.
 * @return {!proto.ondewo.s2t.TurnDetectionOptions} returns this
 */
proto.ondewo.s2t.TurnDetectionOptions.prototype.clearFullUtteranceDeployment = function() {
  return jspb.Message.setField(this, 2, undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.TurnDetectionOptions.prototype.hasFullUtteranceDeployment = function() {
  return jspb.Message.getField(this, 2) != null;
};


/**
 * optional string turn_detection_system_prompt = 3;
 * @return {string}
 */
proto.ondewo.s2t.TurnDetectionOptions.prototype.getTurnDetectionSystemPrompt = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 3, ""));
};


/**
 * @param {string} value
 * @return {!proto.ondewo.s2t.TurnDetectionOptions} returns this
 */
proto.ondewo.s2t.TurnDetectionOptions.prototype.setTurnDetectionSystemPrompt = function(value) {
  return jspb.Message.setField(this, 3, value);
};


/**
 * Clears the field making it undefined.
 * @return {!proto.ondewo.s2t.TurnDetectionOptions} returns this
 */
proto.ondewo.s2t.TurnDetectionOptions.prototype.clearTurnDetectionSystemPrompt = function() {
  return jspb.Message.setField(this, 3, undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.TurnDetectionOptions.prototype.hasTurnDetectionSystemPrompt = function() {
  return jspb.Message.getField(this, 3) != null;
};


/**
 * optional string turn_detection_user_prompt = 4;
 * @return {string}
 */
proto.ondewo.s2t.TurnDetectionOptions.prototype.getTurnDetectionUserPrompt = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 4, ""));
};


/**
 * @param {string} value
 * @return {!proto.ondewo.s2t.TurnDetectionOptions} returns this
 */
proto.ondewo.s2t.TurnDetectionOptions.prototype.setTurnDetectionUserPrompt = function(value) {
  return jspb.Message.setField(this, 4, value);
};


/**
 * Clears the field making it undefined.
 * @return {!proto.ondewo.s2t.TurnDetectionOptions} returns this
 */
proto.ondewo.s2t.TurnDetectionOptions.prototype.clearTurnDetectionUserPrompt = function() {
  return jspb.Message.setField(this, 4, undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.TurnDetectionOptions.prototype.hasTurnDetectionUserPrompt = function() {
  return jspb.Message.getField(this, 4) != null;
};


/**
 * optional OpenaiLlmOptions turn_detection_llm_openai_options = 5;
 * @return {?proto.ondewo.s2t.OpenaiLlmOptions}
 */
proto.ondewo.s2t.TurnDetectionOptions.prototype.getTurnDetectionLlmOpenaiOptions = function() {
  return /** @type{?proto.ondewo.s2t.OpenaiLlmOptions} */ (
    jspb.Message.getWrapperField(this, proto.ondewo.s2t.OpenaiLlmOptions, 5));
};


/**
 * @param {?proto.ondewo.s2t.OpenaiLlmOptions|undefined} value
 * @return {!proto.ondewo.s2t.TurnDetectionOptions} returns this
*/
proto.ondewo.s2t.TurnDetectionOptions.prototype.setTurnDetectionLlmOpenaiOptions = function(value) {
  return jspb.Message.setWrapperField(this, 5, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.ondewo.s2t.TurnDetectionOptions} returns this
 */
proto.ondewo.s2t.TurnDetectionOptions.prototype.clearTurnDetectionLlmOpenaiOptions = function() {
  return this.setTurnDetectionLlmOpenaiOptions(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.TurnDetectionOptions.prototype.hasTurnDetectionLlmOpenaiOptions = function() {
  return jspb.Message.getField(this, 5) != null;
};


/**
 * optional float incomplete_max_silence_seconds = 6;
 * @return {number}
 */
proto.ondewo.s2t.TurnDetectionOptions.prototype.getIncompleteMaxSilenceSeconds = function() {
  return /** @type {number} */ (jspb.Message.getFloatingPointFieldWithDefault(this, 6, 0.0));
};


/**
 * @param {number} value
 * @return {!proto.ondewo.s2t.TurnDetectionOptions} returns this
 */
proto.ondewo.s2t.TurnDetectionOptions.prototype.setIncompleteMaxSilenceSeconds = function(value) {
  return jspb.Message.setField(this, 6, value);
};


/**
 * Clears the field making it undefined.
 * @return {!proto.ondewo.s2t.TurnDetectionOptions} returns this
 */
proto.ondewo.s2t.TurnDetectionOptions.prototype.clearIncompleteMaxSilenceSeconds = function() {
  return jspb.Message.setField(this, 6, undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.TurnDetectionOptions.prototype.hasIncompleteMaxSilenceSeconds = function() {
  return jspb.Message.getField(this, 6) != null;
};


/**
 * optional TurnDetectionConversationContext turn_detection_conversation_context = 7;
 * @return {?proto.ondewo.s2t.TurnDetectionConversationContext}
 */
proto.ondewo.s2t.TurnDetectionOptions.prototype.getTurnDetectionConversationContext = function() {
  return /** @type{?proto.ondewo.s2t.TurnDetectionConversationContext} */ (
    jspb.Message.getWrapperField(this, proto.ondewo.s2t.TurnDetectionConversationContext, 7));
};


/**
 * @param {?proto.ondewo.s2t.TurnDetectionConversationContext|undefined} value
 * @return {!proto.ondewo.s2t.TurnDetectionOptions} returns this
*/
proto.ondewo.s2t.TurnDetectionOptions.prototype.setTurnDetectionConversationContext = function(value) {
  return jspb.Message.setWrapperField(this, 7, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.ondewo.s2t.TurnDetectionOptions} returns this
 */
proto.ondewo.s2t.TurnDetectionOptions.prototype.clearTurnDetectionConversationContext = function() {
  return this.setTurnDetectionConversationContext(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.TurnDetectionOptions.prototype.hasTurnDetectionConversationContext = function() {
  return jspb.Message.getField(this, 7) != null;
};


/**
 * optional TurnDetectionChatLlmOptions turn_detection_chat_llm_options = 8;
 * @return {?proto.ondewo.s2t.TurnDetectionChatLlmOptions}
 */
proto.ondewo.s2t.TurnDetectionOptions.prototype.getTurnDetectionChatLlmOptions = function() {
  return /** @type{?proto.ondewo.s2t.TurnDetectionChatLlmOptions} */ (
    jspb.Message.getWrapperField(this, proto.ondewo.s2t.TurnDetectionChatLlmOptions, 8));
};


/**
 * @param {?proto.ondewo.s2t.TurnDetectionChatLlmOptions|undefined} value
 * @return {!proto.ondewo.s2t.TurnDetectionOptions} returns this
*/
proto.ondewo.s2t.TurnDetectionOptions.prototype.setTurnDetectionChatLlmOptions = function(value) {
  return jspb.Message.setOneofWrapperField(this, 8, proto.ondewo.s2t.TurnDetectionOptions.oneofGroups_[0], value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.ondewo.s2t.TurnDetectionOptions} returns this
 */
proto.ondewo.s2t.TurnDetectionOptions.prototype.clearTurnDetectionChatLlmOptions = function() {
  return this.setTurnDetectionChatLlmOptions(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.TurnDetectionOptions.prototype.hasTurnDetectionChatLlmOptions = function() {
  return jspb.Message.getField(this, 8) != null;
};


/**
 * optional TurnDetectionEndOfUtteranceLlmOptions turn_detection_end_of_utterance_llm_options = 9;
 * @return {?proto.ondewo.s2t.TurnDetectionEndOfUtteranceLlmOptions}
 */
proto.ondewo.s2t.TurnDetectionOptions.prototype.getTurnDetectionEndOfUtteranceLlmOptions = function() {
  return /** @type{?proto.ondewo.s2t.TurnDetectionEndOfUtteranceLlmOptions} */ (
    jspb.Message.getWrapperField(this, proto.ondewo.s2t.TurnDetectionEndOfUtteranceLlmOptions, 9));
};


/**
 * @param {?proto.ondewo.s2t.TurnDetectionEndOfUtteranceLlmOptions|undefined} value
 * @return {!proto.ondewo.s2t.TurnDetectionOptions} returns this
*/
proto.ondewo.s2t.TurnDetectionOptions.prototype.setTurnDetectionEndOfUtteranceLlmOptions = function(value) {
  return jspb.Message.setOneofWrapperField(this, 9, proto.ondewo.s2t.TurnDetectionOptions.oneofGroups_[0], value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.ondewo.s2t.TurnDetectionOptions} returns this
 */
proto.ondewo.s2t.TurnDetectionOptions.prototype.clearTurnDetectionEndOfUtteranceLlmOptions = function() {
  return this.setTurnDetectionEndOfUtteranceLlmOptions(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.TurnDetectionOptions.prototype.hasTurnDetectionEndOfUtteranceLlmOptions = function() {
  return jspb.Message.getField(this, 9) != null;
};


/**
 * optional TurnDetectionOndewoDeOptions turn_detection_ondewo_de_options = 10;
 * @return {?proto.ondewo.s2t.TurnDetectionOndewoDeOptions}
 */
proto.ondewo.s2t.TurnDetectionOptions.prototype.getTurnDetectionOndewoDeOptions = function() {
  return /** @type{?proto.ondewo.s2t.TurnDetectionOndewoDeOptions} */ (
    jspb.Message.getWrapperField(this, proto.ondewo.s2t.TurnDetectionOndewoDeOptions, 10));
};


/**
 * @param {?proto.ondewo.s2t.TurnDetectionOndewoDeOptions|undefined} value
 * @return {!proto.ondewo.s2t.TurnDetectionOptions} returns this
*/
proto.ondewo.s2t.TurnDetectionOptions.prototype.setTurnDetectionOndewoDeOptions = function(value) {
  return jspb.Message.setOneofWrapperField(this, 10, proto.ondewo.s2t.TurnDetectionOptions.oneofGroups_[0], value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.ondewo.s2t.TurnDetectionOptions} returns this
 */
proto.ondewo.s2t.TurnDetectionOptions.prototype.clearTurnDetectionOndewoDeOptions = function() {
  return this.setTurnDetectionOndewoDeOptions(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.TurnDetectionOptions.prototype.hasTurnDetectionOndewoDeOptions = function() {
  return jspb.Message.getField(this, 10) != null;
};


/**
 * optional TurnDetectionOndewoDeFusionOptions turn_detection_ondewo_de_fusion_options = 11;
 * @return {?proto.ondewo.s2t.TurnDetectionOndewoDeFusionOptions}
 */
proto.ondewo.s2t.TurnDetectionOptions.prototype.getTurnDetectionOndewoDeFusionOptions = function() {
  return /** @type{?proto.ondewo.s2t.TurnDetectionOndewoDeFusionOptions} */ (
    jspb.Message.getWrapperField(this, proto.ondewo.s2t.TurnDetectionOndewoDeFusionOptions, 11));
};


/**
 * @param {?proto.ondewo.s2t.TurnDetectionOndewoDeFusionOptions|undefined} value
 * @return {!proto.ondewo.s2t.TurnDetectionOptions} returns this
*/
proto.ondewo.s2t.TurnDetectionOptions.prototype.setTurnDetectionOndewoDeFusionOptions = function(value) {
  return jspb.Message.setOneofWrapperField(this, 11, proto.ondewo.s2t.TurnDetectionOptions.oneofGroups_[0], value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.ondewo.s2t.TurnDetectionOptions} returns this
 */
proto.ondewo.s2t.TurnDetectionOptions.prototype.clearTurnDetectionOndewoDeFusionOptions = function() {
  return this.setTurnDetectionOndewoDeFusionOptions(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.TurnDetectionOptions.prototype.hasTurnDetectionOndewoDeFusionOptions = function() {
  return jspb.Message.getField(this, 11) != null;
};


/**
 * optional TurnDetectionPipecatSmartTurnOptions turn_detection_pipecat_smart_turn_options = 12;
 * @return {?proto.ondewo.s2t.TurnDetectionPipecatSmartTurnOptions}
 */
proto.ondewo.s2t.TurnDetectionOptions.prototype.getTurnDetectionPipecatSmartTurnOptions = function() {
  return /** @type{?proto.ondewo.s2t.TurnDetectionPipecatSmartTurnOptions} */ (
    jspb.Message.getWrapperField(this, proto.ondewo.s2t.TurnDetectionPipecatSmartTurnOptions, 12));
};


/**
 * @param {?proto.ondewo.s2t.TurnDetectionPipecatSmartTurnOptions|undefined} value
 * @return {!proto.ondewo.s2t.TurnDetectionOptions} returns this
*/
proto.ondewo.s2t.TurnDetectionOptions.prototype.setTurnDetectionPipecatSmartTurnOptions = function(value) {
  return jspb.Message.setOneofWrapperField(this, 12, proto.ondewo.s2t.TurnDetectionOptions.oneofGroups_[0], value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.ondewo.s2t.TurnDetectionOptions} returns this
 */
proto.ondewo.s2t.TurnDetectionOptions.prototype.clearTurnDetectionPipecatSmartTurnOptions = function() {
  return this.setTurnDetectionPipecatSmartTurnOptions(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.TurnDetectionOptions.prototype.hasTurnDetectionPipecatSmartTurnOptions = function() {
  return jspb.Message.getField(this, 12) != null;
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.ondewo.s2t.TurnDetectionChatLlmOptions.prototype.toObject = function(opt_includeInstance) {
  return proto.ondewo.s2t.TurnDetectionChatLlmOptions.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.ondewo.s2t.TurnDetectionChatLlmOptions} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.TurnDetectionChatLlmOptions.toObject = function(includeInstance, msg) {
  var f, obj = {
openaiLlmOptions: (f = msg.getOpenaiLlmOptions()) && proto.ondewo.s2t.OpenaiLlmOptions.toObject(includeInstance, f),
systemPrompt: (f = jspb.Message.getField(msg, 2)) == null ? undefined : f,
userPrompt: (f = jspb.Message.getField(msg, 3)) == null ? undefined : f
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.ondewo.s2t.TurnDetectionChatLlmOptions}
 */
proto.ondewo.s2t.TurnDetectionChatLlmOptions.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.ondewo.s2t.TurnDetectionChatLlmOptions;
  return proto.ondewo.s2t.TurnDetectionChatLlmOptions.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.ondewo.s2t.TurnDetectionChatLlmOptions} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.ondewo.s2t.TurnDetectionChatLlmOptions}
 */
proto.ondewo.s2t.TurnDetectionChatLlmOptions.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new proto.ondewo.s2t.OpenaiLlmOptions;
      reader.readMessage(value,proto.ondewo.s2t.OpenaiLlmOptions.deserializeBinaryFromReader);
      msg.setOpenaiLlmOptions(value);
      break;
    case 2:
      var value = /** @type {string} */ (reader.readString());
      msg.setSystemPrompt(value);
      break;
    case 3:
      var value = /** @type {string} */ (reader.readString());
      msg.setUserPrompt(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.ondewo.s2t.TurnDetectionChatLlmOptions.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.ondewo.s2t.TurnDetectionChatLlmOptions.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.ondewo.s2t.TurnDetectionChatLlmOptions} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.TurnDetectionChatLlmOptions.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getOpenaiLlmOptions();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      proto.ondewo.s2t.OpenaiLlmOptions.serializeBinaryToWriter
    );
  }
  f = /** @type {string} */ (jspb.Message.getField(message, 2));
  if (f != null) {
    writer.writeString(
      2,
      f
    );
  }
  f = /** @type {string} */ (jspb.Message.getField(message, 3));
  if (f != null) {
    writer.writeString(
      3,
      f
    );
  }
};


/**
 * optional OpenaiLlmOptions openai_llm_options = 1;
 * @return {?proto.ondewo.s2t.OpenaiLlmOptions}
 */
proto.ondewo.s2t.TurnDetectionChatLlmOptions.prototype.getOpenaiLlmOptions = function() {
  return /** @type{?proto.ondewo.s2t.OpenaiLlmOptions} */ (
    jspb.Message.getWrapperField(this, proto.ondewo.s2t.OpenaiLlmOptions, 1));
};


/**
 * @param {?proto.ondewo.s2t.OpenaiLlmOptions|undefined} value
 * @return {!proto.ondewo.s2t.TurnDetectionChatLlmOptions} returns this
*/
proto.ondewo.s2t.TurnDetectionChatLlmOptions.prototype.setOpenaiLlmOptions = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.ondewo.s2t.TurnDetectionChatLlmOptions} returns this
 */
proto.ondewo.s2t.TurnDetectionChatLlmOptions.prototype.clearOpenaiLlmOptions = function() {
  return this.setOpenaiLlmOptions(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.TurnDetectionChatLlmOptions.prototype.hasOpenaiLlmOptions = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional string system_prompt = 2;
 * @return {string}
 */
proto.ondewo.s2t.TurnDetectionChatLlmOptions.prototype.getSystemPrompt = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 2, ""));
};


/**
 * @param {string} value
 * @return {!proto.ondewo.s2t.TurnDetectionChatLlmOptions} returns this
 */
proto.ondewo.s2t.TurnDetectionChatLlmOptions.prototype.setSystemPrompt = function(value) {
  return jspb.Message.setField(this, 2, value);
};


/**
 * Clears the field making it undefined.
 * @return {!proto.ondewo.s2t.TurnDetectionChatLlmOptions} returns this
 */
proto.ondewo.s2t.TurnDetectionChatLlmOptions.prototype.clearSystemPrompt = function() {
  return jspb.Message.setField(this, 2, undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.TurnDetectionChatLlmOptions.prototype.hasSystemPrompt = function() {
  return jspb.Message.getField(this, 2) != null;
};


/**
 * optional string user_prompt = 3;
 * @return {string}
 */
proto.ondewo.s2t.TurnDetectionChatLlmOptions.prototype.getUserPrompt = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 3, ""));
};


/**
 * @param {string} value
 * @return {!proto.ondewo.s2t.TurnDetectionChatLlmOptions} returns this
 */
proto.ondewo.s2t.TurnDetectionChatLlmOptions.prototype.setUserPrompt = function(value) {
  return jspb.Message.setField(this, 3, value);
};


/**
 * Clears the field making it undefined.
 * @return {!proto.ondewo.s2t.TurnDetectionChatLlmOptions} returns this
 */
proto.ondewo.s2t.TurnDetectionChatLlmOptions.prototype.clearUserPrompt = function() {
  return jspb.Message.setField(this, 3, undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.TurnDetectionChatLlmOptions.prototype.hasUserPrompt = function() {
  return jspb.Message.getField(this, 3) != null;
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.ondewo.s2t.TurnDetectionEndOfUtteranceLlmOptions.prototype.toObject = function(opt_includeInstance) {
  return proto.ondewo.s2t.TurnDetectionEndOfUtteranceLlmOptions.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.ondewo.s2t.TurnDetectionEndOfUtteranceLlmOptions} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.TurnDetectionEndOfUtteranceLlmOptions.toObject = function(includeInstance, msg) {
  var f, obj = {
openaiLlmOptions: (f = msg.getOpenaiLlmOptions()) && proto.ondewo.s2t.OpenaiLlmOptions.toObject(includeInstance, f),
endOfTurnProbabilityThreshold: (f = jspb.Message.getOptionalFloatingPointField(msg, 2)) == null ? undefined : f,
turnDetectionHoldBands: (f = msg.getTurnDetectionHoldBands()) && proto.ondewo.s2t.TurnDetectionHoldBands.toObject(includeInstance, f),
uncertainMinWords: (f = jspb.Message.getField(msg, 4)) == null ? undefined : f,
exactProbability: (f = jspb.Message.getBooleanField(msg, 5)) == null ? undefined : f
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.ondewo.s2t.TurnDetectionEndOfUtteranceLlmOptions}
 */
proto.ondewo.s2t.TurnDetectionEndOfUtteranceLlmOptions.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.ondewo.s2t.TurnDetectionEndOfUtteranceLlmOptions;
  return proto.ondewo.s2t.TurnDetectionEndOfUtteranceLlmOptions.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.ondewo.s2t.TurnDetectionEndOfUtteranceLlmOptions} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.ondewo.s2t.TurnDetectionEndOfUtteranceLlmOptions}
 */
proto.ondewo.s2t.TurnDetectionEndOfUtteranceLlmOptions.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new proto.ondewo.s2t.OpenaiLlmOptions;
      reader.readMessage(value,proto.ondewo.s2t.OpenaiLlmOptions.deserializeBinaryFromReader);
      msg.setOpenaiLlmOptions(value);
      break;
    case 2:
      var value = /** @type {number} */ (reader.readFloat());
      msg.setEndOfTurnProbabilityThreshold(value);
      break;
    case 3:
      var value = new proto.ondewo.s2t.TurnDetectionHoldBands;
      reader.readMessage(value,proto.ondewo.s2t.TurnDetectionHoldBands.deserializeBinaryFromReader);
      msg.setTurnDetectionHoldBands(value);
      break;
    case 4:
      var value = /** @type {number} */ (reader.readUint32());
      msg.setUncertainMinWords(value);
      break;
    case 5:
      var value = /** @type {boolean} */ (reader.readBool());
      msg.setExactProbability(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.ondewo.s2t.TurnDetectionEndOfUtteranceLlmOptions.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.ondewo.s2t.TurnDetectionEndOfUtteranceLlmOptions.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.ondewo.s2t.TurnDetectionEndOfUtteranceLlmOptions} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.TurnDetectionEndOfUtteranceLlmOptions.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getOpenaiLlmOptions();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      proto.ondewo.s2t.OpenaiLlmOptions.serializeBinaryToWriter
    );
  }
  f = /** @type {number} */ (jspb.Message.getField(message, 2));
  if (f != null) {
    writer.writeFloat(
      2,
      f
    );
  }
  f = message.getTurnDetectionHoldBands();
  if (f != null) {
    writer.writeMessage(
      3,
      f,
      proto.ondewo.s2t.TurnDetectionHoldBands.serializeBinaryToWriter
    );
  }
  f = /** @type {number} */ (jspb.Message.getField(message, 4));
  if (f != null) {
    writer.writeUint32(
      4,
      f
    );
  }
  f = /** @type {boolean} */ (jspb.Message.getField(message, 5));
  if (f != null) {
    writer.writeBool(
      5,
      f
    );
  }
};


/**
 * optional OpenaiLlmOptions openai_llm_options = 1;
 * @return {?proto.ondewo.s2t.OpenaiLlmOptions}
 */
proto.ondewo.s2t.TurnDetectionEndOfUtteranceLlmOptions.prototype.getOpenaiLlmOptions = function() {
  return /** @type{?proto.ondewo.s2t.OpenaiLlmOptions} */ (
    jspb.Message.getWrapperField(this, proto.ondewo.s2t.OpenaiLlmOptions, 1));
};


/**
 * @param {?proto.ondewo.s2t.OpenaiLlmOptions|undefined} value
 * @return {!proto.ondewo.s2t.TurnDetectionEndOfUtteranceLlmOptions} returns this
*/
proto.ondewo.s2t.TurnDetectionEndOfUtteranceLlmOptions.prototype.setOpenaiLlmOptions = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.ondewo.s2t.TurnDetectionEndOfUtteranceLlmOptions} returns this
 */
proto.ondewo.s2t.TurnDetectionEndOfUtteranceLlmOptions.prototype.clearOpenaiLlmOptions = function() {
  return this.setOpenaiLlmOptions(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.TurnDetectionEndOfUtteranceLlmOptions.prototype.hasOpenaiLlmOptions = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional float end_of_turn_probability_threshold = 2;
 * @return {number}
 */
proto.ondewo.s2t.TurnDetectionEndOfUtteranceLlmOptions.prototype.getEndOfTurnProbabilityThreshold = function() {
  return /** @type {number} */ (jspb.Message.getFloatingPointFieldWithDefault(this, 2, 0.0));
};


/**
 * @param {number} value
 * @return {!proto.ondewo.s2t.TurnDetectionEndOfUtteranceLlmOptions} returns this
 */
proto.ondewo.s2t.TurnDetectionEndOfUtteranceLlmOptions.prototype.setEndOfTurnProbabilityThreshold = function(value) {
  return jspb.Message.setField(this, 2, value);
};


/**
 * Clears the field making it undefined.
 * @return {!proto.ondewo.s2t.TurnDetectionEndOfUtteranceLlmOptions} returns this
 */
proto.ondewo.s2t.TurnDetectionEndOfUtteranceLlmOptions.prototype.clearEndOfTurnProbabilityThreshold = function() {
  return jspb.Message.setField(this, 2, undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.TurnDetectionEndOfUtteranceLlmOptions.prototype.hasEndOfTurnProbabilityThreshold = function() {
  return jspb.Message.getField(this, 2) != null;
};


/**
 * optional TurnDetectionHoldBands turn_detection_hold_bands = 3;
 * @return {?proto.ondewo.s2t.TurnDetectionHoldBands}
 */
proto.ondewo.s2t.TurnDetectionEndOfUtteranceLlmOptions.prototype.getTurnDetectionHoldBands = function() {
  return /** @type{?proto.ondewo.s2t.TurnDetectionHoldBands} */ (
    jspb.Message.getWrapperField(this, proto.ondewo.s2t.TurnDetectionHoldBands, 3));
};


/**
 * @param {?proto.ondewo.s2t.TurnDetectionHoldBands|undefined} value
 * @return {!proto.ondewo.s2t.TurnDetectionEndOfUtteranceLlmOptions} returns this
*/
proto.ondewo.s2t.TurnDetectionEndOfUtteranceLlmOptions.prototype.setTurnDetectionHoldBands = function(value) {
  return jspb.Message.setWrapperField(this, 3, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.ondewo.s2t.TurnDetectionEndOfUtteranceLlmOptions} returns this
 */
proto.ondewo.s2t.TurnDetectionEndOfUtteranceLlmOptions.prototype.clearTurnDetectionHoldBands = function() {
  return this.setTurnDetectionHoldBands(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.TurnDetectionEndOfUtteranceLlmOptions.prototype.hasTurnDetectionHoldBands = function() {
  return jspb.Message.getField(this, 3) != null;
};


/**
 * optional uint32 uncertain_min_words = 4;
 * @return {number}
 */
proto.ondewo.s2t.TurnDetectionEndOfUtteranceLlmOptions.prototype.getUncertainMinWords = function() {
  return /** @type {number} */ (jspb.Message.getFieldWithDefault(this, 4, 0));
};


/**
 * @param {number} value
 * @return {!proto.ondewo.s2t.TurnDetectionEndOfUtteranceLlmOptions} returns this
 */
proto.ondewo.s2t.TurnDetectionEndOfUtteranceLlmOptions.prototype.setUncertainMinWords = function(value) {
  return jspb.Message.setField(this, 4, value);
};


/**
 * Clears the field making it undefined.
 * @return {!proto.ondewo.s2t.TurnDetectionEndOfUtteranceLlmOptions} returns this
 */
proto.ondewo.s2t.TurnDetectionEndOfUtteranceLlmOptions.prototype.clearUncertainMinWords = function() {
  return jspb.Message.setField(this, 4, undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.TurnDetectionEndOfUtteranceLlmOptions.prototype.hasUncertainMinWords = function() {
  return jspb.Message.getField(this, 4) != null;
};


/**
 * optional bool exact_probability = 5;
 * @return {boolean}
 */
proto.ondewo.s2t.TurnDetectionEndOfUtteranceLlmOptions.prototype.getExactProbability = function() {
  return /** @type {boolean} */ (jspb.Message.getBooleanFieldWithDefault(this, 5, false));
};


/**
 * @param {boolean} value
 * @return {!proto.ondewo.s2t.TurnDetectionEndOfUtteranceLlmOptions} returns this
 */
proto.ondewo.s2t.TurnDetectionEndOfUtteranceLlmOptions.prototype.setExactProbability = function(value) {
  return jspb.Message.setField(this, 5, value);
};


/**
 * Clears the field making it undefined.
 * @return {!proto.ondewo.s2t.TurnDetectionEndOfUtteranceLlmOptions} returns this
 */
proto.ondewo.s2t.TurnDetectionEndOfUtteranceLlmOptions.prototype.clearExactProbability = function() {
  return jspb.Message.setField(this, 5, undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.TurnDetectionEndOfUtteranceLlmOptions.prototype.hasExactProbability = function() {
  return jspb.Message.getField(this, 5) != null;
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.ondewo.s2t.TurnDetectionOndewoDeOptions.prototype.toObject = function(opt_includeInstance) {
  return proto.ondewo.s2t.TurnDetectionOndewoDeOptions.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.ondewo.s2t.TurnDetectionOndewoDeOptions} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.TurnDetectionOndewoDeOptions.toObject = function(includeInstance, msg) {
  var f, obj = {
openaiLlmOptions: (f = msg.getOpenaiLlmOptions()) && proto.ondewo.s2t.OpenaiLlmOptions.toObject(includeInstance, f),
endOfTurnProbabilityThreshold: (f = jspb.Message.getOptionalFloatingPointField(msg, 2)) == null ? undefined : f
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.ondewo.s2t.TurnDetectionOndewoDeOptions}
 */
proto.ondewo.s2t.TurnDetectionOndewoDeOptions.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.ondewo.s2t.TurnDetectionOndewoDeOptions;
  return proto.ondewo.s2t.TurnDetectionOndewoDeOptions.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.ondewo.s2t.TurnDetectionOndewoDeOptions} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.ondewo.s2t.TurnDetectionOndewoDeOptions}
 */
proto.ondewo.s2t.TurnDetectionOndewoDeOptions.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new proto.ondewo.s2t.OpenaiLlmOptions;
      reader.readMessage(value,proto.ondewo.s2t.OpenaiLlmOptions.deserializeBinaryFromReader);
      msg.setOpenaiLlmOptions(value);
      break;
    case 2:
      var value = /** @type {number} */ (reader.readFloat());
      msg.setEndOfTurnProbabilityThreshold(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.ondewo.s2t.TurnDetectionOndewoDeOptions.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.ondewo.s2t.TurnDetectionOndewoDeOptions.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.ondewo.s2t.TurnDetectionOndewoDeOptions} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.TurnDetectionOndewoDeOptions.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getOpenaiLlmOptions();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      proto.ondewo.s2t.OpenaiLlmOptions.serializeBinaryToWriter
    );
  }
  f = /** @type {number} */ (jspb.Message.getField(message, 2));
  if (f != null) {
    writer.writeFloat(
      2,
      f
    );
  }
};


/**
 * optional OpenaiLlmOptions openai_llm_options = 1;
 * @return {?proto.ondewo.s2t.OpenaiLlmOptions}
 */
proto.ondewo.s2t.TurnDetectionOndewoDeOptions.prototype.getOpenaiLlmOptions = function() {
  return /** @type{?proto.ondewo.s2t.OpenaiLlmOptions} */ (
    jspb.Message.getWrapperField(this, proto.ondewo.s2t.OpenaiLlmOptions, 1));
};


/**
 * @param {?proto.ondewo.s2t.OpenaiLlmOptions|undefined} value
 * @return {!proto.ondewo.s2t.TurnDetectionOndewoDeOptions} returns this
*/
proto.ondewo.s2t.TurnDetectionOndewoDeOptions.prototype.setOpenaiLlmOptions = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.ondewo.s2t.TurnDetectionOndewoDeOptions} returns this
 */
proto.ondewo.s2t.TurnDetectionOndewoDeOptions.prototype.clearOpenaiLlmOptions = function() {
  return this.setOpenaiLlmOptions(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.TurnDetectionOndewoDeOptions.prototype.hasOpenaiLlmOptions = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional float end_of_turn_probability_threshold = 2;
 * @return {number}
 */
proto.ondewo.s2t.TurnDetectionOndewoDeOptions.prototype.getEndOfTurnProbabilityThreshold = function() {
  return /** @type {number} */ (jspb.Message.getFloatingPointFieldWithDefault(this, 2, 0.0));
};


/**
 * @param {number} value
 * @return {!proto.ondewo.s2t.TurnDetectionOndewoDeOptions} returns this
 */
proto.ondewo.s2t.TurnDetectionOndewoDeOptions.prototype.setEndOfTurnProbabilityThreshold = function(value) {
  return jspb.Message.setField(this, 2, value);
};


/**
 * Clears the field making it undefined.
 * @return {!proto.ondewo.s2t.TurnDetectionOndewoDeOptions} returns this
 */
proto.ondewo.s2t.TurnDetectionOndewoDeOptions.prototype.clearEndOfTurnProbabilityThreshold = function() {
  return jspb.Message.setField(this, 2, undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.TurnDetectionOndewoDeOptions.prototype.hasEndOfTurnProbabilityThreshold = function() {
  return jspb.Message.getField(this, 2) != null;
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.ondewo.s2t.TurnDetectionOndewoDeFusionOptions.prototype.toObject = function(opt_includeInstance) {
  return proto.ondewo.s2t.TurnDetectionOndewoDeFusionOptions.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.ondewo.s2t.TurnDetectionOndewoDeFusionOptions} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.TurnDetectionOndewoDeFusionOptions.toObject = function(includeInstance, msg) {
  var f, obj = {
openaiLlmOptions: (f = msg.getOpenaiLlmOptions()) && proto.ondewo.s2t.OpenaiLlmOptions.toObject(includeInstance, f),
endOfTurnProbabilityThreshold: (f = jspb.Message.getOptionalFloatingPointField(msg, 2)) == null ? undefined : f
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.ondewo.s2t.TurnDetectionOndewoDeFusionOptions}
 */
proto.ondewo.s2t.TurnDetectionOndewoDeFusionOptions.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.ondewo.s2t.TurnDetectionOndewoDeFusionOptions;
  return proto.ondewo.s2t.TurnDetectionOndewoDeFusionOptions.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.ondewo.s2t.TurnDetectionOndewoDeFusionOptions} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.ondewo.s2t.TurnDetectionOndewoDeFusionOptions}
 */
proto.ondewo.s2t.TurnDetectionOndewoDeFusionOptions.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new proto.ondewo.s2t.OpenaiLlmOptions;
      reader.readMessage(value,proto.ondewo.s2t.OpenaiLlmOptions.deserializeBinaryFromReader);
      msg.setOpenaiLlmOptions(value);
      break;
    case 2:
      var value = /** @type {number} */ (reader.readFloat());
      msg.setEndOfTurnProbabilityThreshold(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.ondewo.s2t.TurnDetectionOndewoDeFusionOptions.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.ondewo.s2t.TurnDetectionOndewoDeFusionOptions.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.ondewo.s2t.TurnDetectionOndewoDeFusionOptions} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.TurnDetectionOndewoDeFusionOptions.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getOpenaiLlmOptions();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      proto.ondewo.s2t.OpenaiLlmOptions.serializeBinaryToWriter
    );
  }
  f = /** @type {number} */ (jspb.Message.getField(message, 2));
  if (f != null) {
    writer.writeFloat(
      2,
      f
    );
  }
};


/**
 * optional OpenaiLlmOptions openai_llm_options = 1;
 * @return {?proto.ondewo.s2t.OpenaiLlmOptions}
 */
proto.ondewo.s2t.TurnDetectionOndewoDeFusionOptions.prototype.getOpenaiLlmOptions = function() {
  return /** @type{?proto.ondewo.s2t.OpenaiLlmOptions} */ (
    jspb.Message.getWrapperField(this, proto.ondewo.s2t.OpenaiLlmOptions, 1));
};


/**
 * @param {?proto.ondewo.s2t.OpenaiLlmOptions|undefined} value
 * @return {!proto.ondewo.s2t.TurnDetectionOndewoDeFusionOptions} returns this
*/
proto.ondewo.s2t.TurnDetectionOndewoDeFusionOptions.prototype.setOpenaiLlmOptions = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.ondewo.s2t.TurnDetectionOndewoDeFusionOptions} returns this
 */
proto.ondewo.s2t.TurnDetectionOndewoDeFusionOptions.prototype.clearOpenaiLlmOptions = function() {
  return this.setOpenaiLlmOptions(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.TurnDetectionOndewoDeFusionOptions.prototype.hasOpenaiLlmOptions = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional float end_of_turn_probability_threshold = 2;
 * @return {number}
 */
proto.ondewo.s2t.TurnDetectionOndewoDeFusionOptions.prototype.getEndOfTurnProbabilityThreshold = function() {
  return /** @type {number} */ (jspb.Message.getFloatingPointFieldWithDefault(this, 2, 0.0));
};


/**
 * @param {number} value
 * @return {!proto.ondewo.s2t.TurnDetectionOndewoDeFusionOptions} returns this
 */
proto.ondewo.s2t.TurnDetectionOndewoDeFusionOptions.prototype.setEndOfTurnProbabilityThreshold = function(value) {
  return jspb.Message.setField(this, 2, value);
};


/**
 * Clears the field making it undefined.
 * @return {!proto.ondewo.s2t.TurnDetectionOndewoDeFusionOptions} returns this
 */
proto.ondewo.s2t.TurnDetectionOndewoDeFusionOptions.prototype.clearEndOfTurnProbabilityThreshold = function() {
  return jspb.Message.setField(this, 2, undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.TurnDetectionOndewoDeFusionOptions.prototype.hasEndOfTurnProbabilityThreshold = function() {
  return jspb.Message.getField(this, 2) != null;
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.ondewo.s2t.TurnDetectionPipecatSmartTurnOptions.prototype.toObject = function(opt_includeInstance) {
  return proto.ondewo.s2t.TurnDetectionPipecatSmartTurnOptions.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.ondewo.s2t.TurnDetectionPipecatSmartTurnOptions} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.TurnDetectionPipecatSmartTurnOptions.toObject = function(includeInstance, msg) {
  var f, obj = {
modelName: (f = jspb.Message.getField(msg, 1)) == null ? undefined : f,
tritonServerHost: (f = jspb.Message.getField(msg, 2)) == null ? undefined : f,
tritonServerPort: (f = jspb.Message.getField(msg, 3)) == null ? undefined : f,
maxAudioSeconds: (f = jspb.Message.getOptionalFloatingPointField(msg, 4)) == null ? undefined : f,
timeoutSeconds: (f = jspb.Message.getOptionalFloatingPointField(msg, 5)) == null ? undefined : f,
endOfTurnProbabilityThreshold: (f = jspb.Message.getOptionalFloatingPointField(msg, 6)) == null ? undefined : f
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.ondewo.s2t.TurnDetectionPipecatSmartTurnOptions}
 */
proto.ondewo.s2t.TurnDetectionPipecatSmartTurnOptions.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.ondewo.s2t.TurnDetectionPipecatSmartTurnOptions;
  return proto.ondewo.s2t.TurnDetectionPipecatSmartTurnOptions.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.ondewo.s2t.TurnDetectionPipecatSmartTurnOptions} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.ondewo.s2t.TurnDetectionPipecatSmartTurnOptions}
 */
proto.ondewo.s2t.TurnDetectionPipecatSmartTurnOptions.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {string} */ (reader.readString());
      msg.setModelName(value);
      break;
    case 2:
      var value = /** @type {string} */ (reader.readString());
      msg.setTritonServerHost(value);
      break;
    case 3:
      var value = /** @type {number} */ (reader.readInt64());
      msg.setTritonServerPort(value);
      break;
    case 4:
      var value = /** @type {number} */ (reader.readFloat());
      msg.setMaxAudioSeconds(value);
      break;
    case 5:
      var value = /** @type {number} */ (reader.readFloat());
      msg.setTimeoutSeconds(value);
      break;
    case 6:
      var value = /** @type {number} */ (reader.readFloat());
      msg.setEndOfTurnProbabilityThreshold(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.ondewo.s2t.TurnDetectionPipecatSmartTurnOptions.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.ondewo.s2t.TurnDetectionPipecatSmartTurnOptions.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.ondewo.s2t.TurnDetectionPipecatSmartTurnOptions} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.TurnDetectionPipecatSmartTurnOptions.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = /** @type {string} */ (jspb.Message.getField(message, 1));
  if (f != null) {
    writer.writeString(
      1,
      f
    );
  }
  f = /** @type {string} */ (jspb.Message.getField(message, 2));
  if (f != null) {
    writer.writeString(
      2,
      f
    );
  }
  f = /** @type {number} */ (jspb.Message.getField(message, 3));
  if (f != null) {
    writer.writeInt64(
      3,
      f
    );
  }
  f = /** @type {number} */ (jspb.Message.getField(message, 4));
  if (f != null) {
    writer.writeFloat(
      4,
      f
    );
  }
  f = /** @type {number} */ (jspb.Message.getField(message, 5));
  if (f != null) {
    writer.writeFloat(
      5,
      f
    );
  }
  f = /** @type {number} */ (jspb.Message.getField(message, 6));
  if (f != null) {
    writer.writeFloat(
      6,
      f
    );
  }
};


/**
 * optional string model_name = 1;
 * @return {string}
 */
proto.ondewo.s2t.TurnDetectionPipecatSmartTurnOptions.prototype.getModelName = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 1, ""));
};


/**
 * @param {string} value
 * @return {!proto.ondewo.s2t.TurnDetectionPipecatSmartTurnOptions} returns this
 */
proto.ondewo.s2t.TurnDetectionPipecatSmartTurnOptions.prototype.setModelName = function(value) {
  return jspb.Message.setField(this, 1, value);
};


/**
 * Clears the field making it undefined.
 * @return {!proto.ondewo.s2t.TurnDetectionPipecatSmartTurnOptions} returns this
 */
proto.ondewo.s2t.TurnDetectionPipecatSmartTurnOptions.prototype.clearModelName = function() {
  return jspb.Message.setField(this, 1, undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.TurnDetectionPipecatSmartTurnOptions.prototype.hasModelName = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional string triton_server_host = 2;
 * @return {string}
 */
proto.ondewo.s2t.TurnDetectionPipecatSmartTurnOptions.prototype.getTritonServerHost = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 2, ""));
};


/**
 * @param {string} value
 * @return {!proto.ondewo.s2t.TurnDetectionPipecatSmartTurnOptions} returns this
 */
proto.ondewo.s2t.TurnDetectionPipecatSmartTurnOptions.prototype.setTritonServerHost = function(value) {
  return jspb.Message.setField(this, 2, value);
};


/**
 * Clears the field making it undefined.
 * @return {!proto.ondewo.s2t.TurnDetectionPipecatSmartTurnOptions} returns this
 */
proto.ondewo.s2t.TurnDetectionPipecatSmartTurnOptions.prototype.clearTritonServerHost = function() {
  return jspb.Message.setField(this, 2, undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.TurnDetectionPipecatSmartTurnOptions.prototype.hasTritonServerHost = function() {
  return jspb.Message.getField(this, 2) != null;
};


/**
 * optional int64 triton_server_port = 3;
 * @return {number}
 */
proto.ondewo.s2t.TurnDetectionPipecatSmartTurnOptions.prototype.getTritonServerPort = function() {
  return /** @type {number} */ (jspb.Message.getFieldWithDefault(this, 3, 0));
};


/**
 * @param {number} value
 * @return {!proto.ondewo.s2t.TurnDetectionPipecatSmartTurnOptions} returns this
 */
proto.ondewo.s2t.TurnDetectionPipecatSmartTurnOptions.prototype.setTritonServerPort = function(value) {
  return jspb.Message.setField(this, 3, value);
};


/**
 * Clears the field making it undefined.
 * @return {!proto.ondewo.s2t.TurnDetectionPipecatSmartTurnOptions} returns this
 */
proto.ondewo.s2t.TurnDetectionPipecatSmartTurnOptions.prototype.clearTritonServerPort = function() {
  return jspb.Message.setField(this, 3, undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.TurnDetectionPipecatSmartTurnOptions.prototype.hasTritonServerPort = function() {
  return jspb.Message.getField(this, 3) != null;
};


/**
 * optional float max_audio_seconds = 4;
 * @return {number}
 */
proto.ondewo.s2t.TurnDetectionPipecatSmartTurnOptions.prototype.getMaxAudioSeconds = function() {
  return /** @type {number} */ (jspb.Message.getFloatingPointFieldWithDefault(this, 4, 0.0));
};


/**
 * @param {number} value
 * @return {!proto.ondewo.s2t.TurnDetectionPipecatSmartTurnOptions} returns this
 */
proto.ondewo.s2t.TurnDetectionPipecatSmartTurnOptions.prototype.setMaxAudioSeconds = function(value) {
  return jspb.Message.setField(this, 4, value);
};


/**
 * Clears the field making it undefined.
 * @return {!proto.ondewo.s2t.TurnDetectionPipecatSmartTurnOptions} returns this
 */
proto.ondewo.s2t.TurnDetectionPipecatSmartTurnOptions.prototype.clearMaxAudioSeconds = function() {
  return jspb.Message.setField(this, 4, undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.TurnDetectionPipecatSmartTurnOptions.prototype.hasMaxAudioSeconds = function() {
  return jspb.Message.getField(this, 4) != null;
};


/**
 * optional float timeout_seconds = 5;
 * @return {number}
 */
proto.ondewo.s2t.TurnDetectionPipecatSmartTurnOptions.prototype.getTimeoutSeconds = function() {
  return /** @type {number} */ (jspb.Message.getFloatingPointFieldWithDefault(this, 5, 0.0));
};


/**
 * @param {number} value
 * @return {!proto.ondewo.s2t.TurnDetectionPipecatSmartTurnOptions} returns this
 */
proto.ondewo.s2t.TurnDetectionPipecatSmartTurnOptions.prototype.setTimeoutSeconds = function(value) {
  return jspb.Message.setField(this, 5, value);
};


/**
 * Clears the field making it undefined.
 * @return {!proto.ondewo.s2t.TurnDetectionPipecatSmartTurnOptions} returns this
 */
proto.ondewo.s2t.TurnDetectionPipecatSmartTurnOptions.prototype.clearTimeoutSeconds = function() {
  return jspb.Message.setField(this, 5, undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.TurnDetectionPipecatSmartTurnOptions.prototype.hasTimeoutSeconds = function() {
  return jspb.Message.getField(this, 5) != null;
};


/**
 * optional float end_of_turn_probability_threshold = 6;
 * @return {number}
 */
proto.ondewo.s2t.TurnDetectionPipecatSmartTurnOptions.prototype.getEndOfTurnProbabilityThreshold = function() {
  return /** @type {number} */ (jspb.Message.getFloatingPointFieldWithDefault(this, 6, 0.0));
};


/**
 * @param {number} value
 * @return {!proto.ondewo.s2t.TurnDetectionPipecatSmartTurnOptions} returns this
 */
proto.ondewo.s2t.TurnDetectionPipecatSmartTurnOptions.prototype.setEndOfTurnProbabilityThreshold = function(value) {
  return jspb.Message.setField(this, 6, value);
};


/**
 * Clears the field making it undefined.
 * @return {!proto.ondewo.s2t.TurnDetectionPipecatSmartTurnOptions} returns this
 */
proto.ondewo.s2t.TurnDetectionPipecatSmartTurnOptions.prototype.clearEndOfTurnProbabilityThreshold = function() {
  return jspb.Message.setField(this, 6, undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.TurnDetectionPipecatSmartTurnOptions.prototype.hasEndOfTurnProbabilityThreshold = function() {
  return jspb.Message.getField(this, 6) != null;
};



/**
 * List of repeated fields within this message type.
 * @private {!Array<number>}
 * @const
 */
proto.ondewo.s2t.TurnDetectionConversationContext.repeatedFields_ = [1];



if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.ondewo.s2t.TurnDetectionConversationContext.prototype.toObject = function(opt_includeInstance) {
  return proto.ondewo.s2t.TurnDetectionConversationContext.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.ondewo.s2t.TurnDetectionConversationContext} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.TurnDetectionConversationContext.toObject = function(includeInstance, msg) {
  var f, obj = {
turnDetectionContextTurnsList: jspb.Message.toObjectList(msg.getTurnDetectionContextTurnsList(),
    proto.ondewo.s2t.TurnDetectionContextTurn.toObject, includeInstance)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.ondewo.s2t.TurnDetectionConversationContext}
 */
proto.ondewo.s2t.TurnDetectionConversationContext.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.ondewo.s2t.TurnDetectionConversationContext;
  return proto.ondewo.s2t.TurnDetectionConversationContext.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.ondewo.s2t.TurnDetectionConversationContext} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.ondewo.s2t.TurnDetectionConversationContext}
 */
proto.ondewo.s2t.TurnDetectionConversationContext.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new proto.ondewo.s2t.TurnDetectionContextTurn;
      reader.readMessage(value,proto.ondewo.s2t.TurnDetectionContextTurn.deserializeBinaryFromReader);
      msg.addTurnDetectionContextTurns(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.ondewo.s2t.TurnDetectionConversationContext.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.ondewo.s2t.TurnDetectionConversationContext.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.ondewo.s2t.TurnDetectionConversationContext} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.TurnDetectionConversationContext.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getTurnDetectionContextTurnsList();
  if (f.length > 0) {
    writer.writeRepeatedMessage(
      1,
      f,
      proto.ondewo.s2t.TurnDetectionContextTurn.serializeBinaryToWriter
    );
  }
};


/**
 * repeated TurnDetectionContextTurn turn_detection_context_turns = 1;
 * @return {!Array<!proto.ondewo.s2t.TurnDetectionContextTurn>}
 */
proto.ondewo.s2t.TurnDetectionConversationContext.prototype.getTurnDetectionContextTurnsList = function() {
  return /** @type{!Array<!proto.ondewo.s2t.TurnDetectionContextTurn>} */ (
    jspb.Message.getRepeatedWrapperField(this, proto.ondewo.s2t.TurnDetectionContextTurn, 1));
};


/**
 * @param {!Array<!proto.ondewo.s2t.TurnDetectionContextTurn>} value
 * @return {!proto.ondewo.s2t.TurnDetectionConversationContext} returns this
*/
proto.ondewo.s2t.TurnDetectionConversationContext.prototype.setTurnDetectionContextTurnsList = function(value) {
  return jspb.Message.setRepeatedWrapperField(this, 1, value);
};


/**
 * @param {!proto.ondewo.s2t.TurnDetectionContextTurn=} opt_value
 * @param {number=} opt_index
 * @return {!proto.ondewo.s2t.TurnDetectionContextTurn}
 */
proto.ondewo.s2t.TurnDetectionConversationContext.prototype.addTurnDetectionContextTurns = function(opt_value, opt_index) {
  return jspb.Message.addToRepeatedWrapperField(this, 1, opt_value, proto.ondewo.s2t.TurnDetectionContextTurn, opt_index);
};


/**
 * Clears the list making it empty but non-null.
 * @return {!proto.ondewo.s2t.TurnDetectionConversationContext} returns this
 */
proto.ondewo.s2t.TurnDetectionConversationContext.prototype.clearTurnDetectionContextTurnsList = function() {
  return this.setTurnDetectionContextTurnsList([]);
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.ondewo.s2t.TurnDetectionContextTurn.prototype.toObject = function(opt_includeInstance) {
  return proto.ondewo.s2t.TurnDetectionContextTurn.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.ondewo.s2t.TurnDetectionContextTurn} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.TurnDetectionContextTurn.toObject = function(includeInstance, msg) {
  var f, obj = {
role: jspb.Message.getFieldWithDefault(msg, 1, 0),
text: jspb.Message.getFieldWithDefault(msg, 2, "")
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.ondewo.s2t.TurnDetectionContextTurn}
 */
proto.ondewo.s2t.TurnDetectionContextTurn.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.ondewo.s2t.TurnDetectionContextTurn;
  return proto.ondewo.s2t.TurnDetectionContextTurn.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.ondewo.s2t.TurnDetectionContextTurn} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.ondewo.s2t.TurnDetectionContextTurn}
 */
proto.ondewo.s2t.TurnDetectionContextTurn.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {!proto.ondewo.s2t.TurnDetectionContextTurn.Role} */ (reader.readEnum());
      msg.setRole(value);
      break;
    case 2:
      var value = /** @type {string} */ (reader.readString());
      msg.setText(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.ondewo.s2t.TurnDetectionContextTurn.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.ondewo.s2t.TurnDetectionContextTurn.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.ondewo.s2t.TurnDetectionContextTurn} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.TurnDetectionContextTurn.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getRole();
  if (f !== 0.0) {
    writer.writeEnum(
      1,
      f
    );
  }
  f = message.getText();
  if (f.length > 0) {
    writer.writeString(
      2,
      f
    );
  }
};


/**
 * @enum {number}
 */
proto.ondewo.s2t.TurnDetectionContextTurn.Role = {
  ROLE_UNSPECIFIED: 0,
  ROLE_USER: 1,
  ROLE_ASSISTANT: 2
};

/**
 * optional Role role = 1;
 * @return {!proto.ondewo.s2t.TurnDetectionContextTurn.Role}
 */
proto.ondewo.s2t.TurnDetectionContextTurn.prototype.getRole = function() {
  return /** @type {!proto.ondewo.s2t.TurnDetectionContextTurn.Role} */ (jspb.Message.getFieldWithDefault(this, 1, 0));
};


/**
 * @param {!proto.ondewo.s2t.TurnDetectionContextTurn.Role} value
 * @return {!proto.ondewo.s2t.TurnDetectionContextTurn} returns this
 */
proto.ondewo.s2t.TurnDetectionContextTurn.prototype.setRole = function(value) {
  return jspb.Message.setProto3EnumField(this, 1, value);
};


/**
 * optional string text = 2;
 * @return {string}
 */
proto.ondewo.s2t.TurnDetectionContextTurn.prototype.getText = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 2, ""));
};


/**
 * @param {string} value
 * @return {!proto.ondewo.s2t.TurnDetectionContextTurn} returns this
 */
proto.ondewo.s2t.TurnDetectionContextTurn.prototype.setText = function(value) {
  return jspb.Message.setProto3StringField(this, 2, value);
};



/**
 * List of repeated fields within this message type.
 * @private {!Array<number>}
 * @const
 */
proto.ondewo.s2t.TurnDetectionHoldBands.repeatedFields_ = [1];



if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.ondewo.s2t.TurnDetectionHoldBands.prototype.toObject = function(opt_includeInstance) {
  return proto.ondewo.s2t.TurnDetectionHoldBands.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.ondewo.s2t.TurnDetectionHoldBands} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.TurnDetectionHoldBands.toObject = function(includeInstance, msg) {
  var f, obj = {
turnDetectionHoldBandsList: jspb.Message.toObjectList(msg.getTurnDetectionHoldBandsList(),
    proto.ondewo.s2t.TurnDetectionHoldBand.toObject, includeInstance)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.ondewo.s2t.TurnDetectionHoldBands}
 */
proto.ondewo.s2t.TurnDetectionHoldBands.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.ondewo.s2t.TurnDetectionHoldBands;
  return proto.ondewo.s2t.TurnDetectionHoldBands.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.ondewo.s2t.TurnDetectionHoldBands} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.ondewo.s2t.TurnDetectionHoldBands}
 */
proto.ondewo.s2t.TurnDetectionHoldBands.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new proto.ondewo.s2t.TurnDetectionHoldBand;
      reader.readMessage(value,proto.ondewo.s2t.TurnDetectionHoldBand.deserializeBinaryFromReader);
      msg.addTurnDetectionHoldBands(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.ondewo.s2t.TurnDetectionHoldBands.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.ondewo.s2t.TurnDetectionHoldBands.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.ondewo.s2t.TurnDetectionHoldBands} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.TurnDetectionHoldBands.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getTurnDetectionHoldBandsList();
  if (f.length > 0) {
    writer.writeRepeatedMessage(
      1,
      f,
      proto.ondewo.s2t.TurnDetectionHoldBand.serializeBinaryToWriter
    );
  }
};


/**
 * repeated TurnDetectionHoldBand turn_detection_hold_bands = 1;
 * @return {!Array<!proto.ondewo.s2t.TurnDetectionHoldBand>}
 */
proto.ondewo.s2t.TurnDetectionHoldBands.prototype.getTurnDetectionHoldBandsList = function() {
  return /** @type{!Array<!proto.ondewo.s2t.TurnDetectionHoldBand>} */ (
    jspb.Message.getRepeatedWrapperField(this, proto.ondewo.s2t.TurnDetectionHoldBand, 1));
};


/**
 * @param {!Array<!proto.ondewo.s2t.TurnDetectionHoldBand>} value
 * @return {!proto.ondewo.s2t.TurnDetectionHoldBands} returns this
*/
proto.ondewo.s2t.TurnDetectionHoldBands.prototype.setTurnDetectionHoldBandsList = function(value) {
  return jspb.Message.setRepeatedWrapperField(this, 1, value);
};


/**
 * @param {!proto.ondewo.s2t.TurnDetectionHoldBand=} opt_value
 * @param {number=} opt_index
 * @return {!proto.ondewo.s2t.TurnDetectionHoldBand}
 */
proto.ondewo.s2t.TurnDetectionHoldBands.prototype.addTurnDetectionHoldBands = function(opt_value, opt_index) {
  return jspb.Message.addToRepeatedWrapperField(this, 1, opt_value, proto.ondewo.s2t.TurnDetectionHoldBand, opt_index);
};


/**
 * Clears the list making it empty but non-null.
 * @return {!proto.ondewo.s2t.TurnDetectionHoldBands} returns this
 */
proto.ondewo.s2t.TurnDetectionHoldBands.prototype.clearTurnDetectionHoldBandsList = function() {
  return this.setTurnDetectionHoldBandsList([]);
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.ondewo.s2t.TurnDetectionHoldBand.prototype.toObject = function(opt_includeInstance) {
  return proto.ondewo.s2t.TurnDetectionHoldBand.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.ondewo.s2t.TurnDetectionHoldBand} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.TurnDetectionHoldBand.toObject = function(includeInstance, msg) {
  var f, obj = {
upperProbability: jspb.Message.getFloatingPointFieldWithDefault(msg, 1, 0.0),
maxSilenceSeconds: jspb.Message.getFloatingPointFieldWithDefault(msg, 2, 0.0)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.ondewo.s2t.TurnDetectionHoldBand}
 */
proto.ondewo.s2t.TurnDetectionHoldBand.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.ondewo.s2t.TurnDetectionHoldBand;
  return proto.ondewo.s2t.TurnDetectionHoldBand.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.ondewo.s2t.TurnDetectionHoldBand} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.ondewo.s2t.TurnDetectionHoldBand}
 */
proto.ondewo.s2t.TurnDetectionHoldBand.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {number} */ (reader.readFloat());
      msg.setUpperProbability(value);
      break;
    case 2:
      var value = /** @type {number} */ (reader.readFloat());
      msg.setMaxSilenceSeconds(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.ondewo.s2t.TurnDetectionHoldBand.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.ondewo.s2t.TurnDetectionHoldBand.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.ondewo.s2t.TurnDetectionHoldBand} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.TurnDetectionHoldBand.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getUpperProbability();
  if (f !== 0.0) {
    writer.writeFloat(
      1,
      f
    );
  }
  f = message.getMaxSilenceSeconds();
  if (f !== 0.0) {
    writer.writeFloat(
      2,
      f
    );
  }
};


/**
 * optional float upper_probability = 1;
 * @return {number}
 */
proto.ondewo.s2t.TurnDetectionHoldBand.prototype.getUpperProbability = function() {
  return /** @type {number} */ (jspb.Message.getFloatingPointFieldWithDefault(this, 1, 0.0));
};


/**
 * @param {number} value
 * @return {!proto.ondewo.s2t.TurnDetectionHoldBand} returns this
 */
proto.ondewo.s2t.TurnDetectionHoldBand.prototype.setUpperProbability = function(value) {
  return jspb.Message.setProto3FloatField(this, 1, value);
};


/**
 * optional float max_silence_seconds = 2;
 * @return {number}
 */
proto.ondewo.s2t.TurnDetectionHoldBand.prototype.getMaxSilenceSeconds = function() {
  return /** @type {number} */ (jspb.Message.getFloatingPointFieldWithDefault(this, 2, 0.0));
};


/**
 * @param {number} value
 * @return {!proto.ondewo.s2t.TurnDetectionHoldBand} returns this
 */
proto.ondewo.s2t.TurnDetectionHoldBand.prototype.setMaxSilenceSeconds = function(value) {
  return jspb.Message.setProto3FloatField(this, 2, value);
};



/**
 * List of repeated fields within this message type.
 * @private {!Array<number>}
 * @const
 */
proto.ondewo.s2t.OpenaiLlmOptions.repeatedFields_ = [25];



if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.toObject = function(opt_includeInstance) {
  return proto.ondewo.s2t.OpenaiLlmOptions.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.ondewo.s2t.OpenaiLlmOptions} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.OpenaiLlmOptions.toObject = function(includeInstance, msg) {
  var f, obj = {
apiKey: (f = jspb.Message.getField(msg, 1)) == null ? undefined : f,
organization: (f = jspb.Message.getField(msg, 2)) == null ? undefined : f,
project: (f = jspb.Message.getField(msg, 3)) == null ? undefined : f,
webhookSecret: (f = jspb.Message.getField(msg, 4)) == null ? undefined : f,
baseUrl: (f = jspb.Message.getField(msg, 5)) == null ? undefined : f,
websocketBaseUrl: (f = jspb.Message.getField(msg, 6)) == null ? undefined : f,
timeout: (f = jspb.Message.getOptionalFloatingPointField(msg, 7)) == null ? undefined : f,
maxRetries: (f = jspb.Message.getField(msg, 8)) == null ? undefined : f,
defaultHeadersMap: (f = msg.getDefaultHeadersMap()) ? f.toObject(includeInstance, undefined) : [],
defaultQuery: (f = msg.getDefaultQuery()) && google_protobuf_struct_pb.Struct.toObject(includeInstance, f),
strictResponseValidation: (f = jspb.Message.getBooleanField(msg, 11)) == null ? undefined : f,
model: jspb.Message.getFieldWithDefault(msg, 12, ""),
frequencyPenalty: (f = jspb.Message.getOptionalFloatingPointField(msg, 13)) == null ? undefined : f,
logitBiasMap: (f = msg.getLogitBiasMap()) ? f.toObject(includeInstance, undefined) : [],
logprobs: (f = jspb.Message.getBooleanField(msg, 15)) == null ? undefined : f,
maxCompletionTokens: (f = jspb.Message.getField(msg, 16)) == null ? undefined : f,
maxTokens: (f = jspb.Message.getField(msg, 17)) == null ? undefined : f,
metadata: (f = msg.getMetadata()) && google_protobuf_struct_pb.Struct.toObject(includeInstance, f),
n: (f = jspb.Message.getField(msg, 19)) == null ? undefined : f,
presencePenalty: (f = jspb.Message.getOptionalFloatingPointField(msg, 20)) == null ? undefined : f,
promptCacheKey: (f = jspb.Message.getField(msg, 21)) == null ? undefined : f,
reasoningEffort: (f = jspb.Message.getField(msg, 22)) == null ? undefined : f,
seed: (f = jspb.Message.getField(msg, 23)) == null ? undefined : f,
serviceTier: (f = jspb.Message.getField(msg, 24)) == null ? undefined : f,
stopList: (f = jspb.Message.getRepeatedField(msg, 25)) == null ? undefined : f,
store: (f = jspb.Message.getBooleanField(msg, 26)) == null ? undefined : f,
temperature: (f = jspb.Message.getOptionalFloatingPointField(msg, 27)) == null ? undefined : f,
topLogprobs: (f = jspb.Message.getField(msg, 28)) == null ? undefined : f,
topP: (f = jspb.Message.getOptionalFloatingPointField(msg, 29)) == null ? undefined : f,
user: (f = jspb.Message.getField(msg, 30)) == null ? undefined : f,
verbosity: (f = jspb.Message.getField(msg, 31)) == null ? undefined : f,
extraHeaders: (f = msg.getExtraHeaders()) && google_protobuf_struct_pb.Struct.toObject(includeInstance, f),
extraQuery: (f = msg.getExtraQuery()) && google_protobuf_struct_pb.Struct.toObject(includeInstance, f),
extraBody: (f = msg.getExtraBody()) && google_protobuf_struct_pb.Struct.toObject(includeInstance, f)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.ondewo.s2t.OpenaiLlmOptions}
 */
proto.ondewo.s2t.OpenaiLlmOptions.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.ondewo.s2t.OpenaiLlmOptions;
  return proto.ondewo.s2t.OpenaiLlmOptions.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.ondewo.s2t.OpenaiLlmOptions} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.ondewo.s2t.OpenaiLlmOptions}
 */
proto.ondewo.s2t.OpenaiLlmOptions.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {string} */ (reader.readString());
      msg.setApiKey(value);
      break;
    case 2:
      var value = /** @type {string} */ (reader.readString());
      msg.setOrganization(value);
      break;
    case 3:
      var value = /** @type {string} */ (reader.readString());
      msg.setProject(value);
      break;
    case 4:
      var value = /** @type {string} */ (reader.readString());
      msg.setWebhookSecret(value);
      break;
    case 5:
      var value = /** @type {string} */ (reader.readString());
      msg.setBaseUrl(value);
      break;
    case 6:
      var value = /** @type {string} */ (reader.readString());
      msg.setWebsocketBaseUrl(value);
      break;
    case 7:
      var value = /** @type {number} */ (reader.readFloat());
      msg.setTimeout(value);
      break;
    case 8:
      var value = /** @type {number} */ (reader.readInt32());
      msg.setMaxRetries(value);
      break;
    case 9:
      var value = msg.getDefaultHeadersMap();
      reader.readMessage(value, function(message, reader) {
        jspb.Map.deserializeBinary(message, reader, jspb.BinaryReader.prototype.readString, jspb.BinaryReader.prototype.readString, null, "", "");
         });
      break;
    case 10:
      var value = new google_protobuf_struct_pb.Struct;
      reader.readMessage(value,google_protobuf_struct_pb.Struct.deserializeBinaryFromReader);
      msg.setDefaultQuery(value);
      break;
    case 11:
      var value = /** @type {boolean} */ (reader.readBool());
      msg.setStrictResponseValidation(value);
      break;
    case 12:
      var value = /** @type {string} */ (reader.readString());
      msg.setModel(value);
      break;
    case 13:
      var value = /** @type {number} */ (reader.readFloat());
      msg.setFrequencyPenalty(value);
      break;
    case 14:
      var value = msg.getLogitBiasMap();
      reader.readMessage(value, function(message, reader) {
        jspb.Map.deserializeBinary(message, reader, jspb.BinaryReader.prototype.readString, jspb.BinaryReader.prototype.readInt32, null, "", 0);
         });
      break;
    case 15:
      var value = /** @type {boolean} */ (reader.readBool());
      msg.setLogprobs(value);
      break;
    case 16:
      var value = /** @type {number} */ (reader.readInt32());
      msg.setMaxCompletionTokens(value);
      break;
    case 17:
      var value = /** @type {number} */ (reader.readInt32());
      msg.setMaxTokens(value);
      break;
    case 18:
      var value = new google_protobuf_struct_pb.Struct;
      reader.readMessage(value,google_protobuf_struct_pb.Struct.deserializeBinaryFromReader);
      msg.setMetadata(value);
      break;
    case 19:
      var value = /** @type {number} */ (reader.readInt32());
      msg.setN(value);
      break;
    case 20:
      var value = /** @type {number} */ (reader.readFloat());
      msg.setPresencePenalty(value);
      break;
    case 21:
      var value = /** @type {string} */ (reader.readString());
      msg.setPromptCacheKey(value);
      break;
    case 22:
      var value = /** @type {!proto.ondewo.s2t.ReasoningEffort} */ (reader.readEnum());
      msg.setReasoningEffort(value);
      break;
    case 23:
      var value = /** @type {number} */ (reader.readInt64());
      msg.setSeed(value);
      break;
    case 24:
      var value = /** @type {!proto.ondewo.s2t.ServiceTier} */ (reader.readEnum());
      msg.setServiceTier(value);
      break;
    case 25:
      var value = /** @type {string} */ (reader.readString());
      msg.addStop(value);
      break;
    case 26:
      var value = /** @type {boolean} */ (reader.readBool());
      msg.setStore(value);
      break;
    case 27:
      var value = /** @type {number} */ (reader.readFloat());
      msg.setTemperature(value);
      break;
    case 28:
      var value = /** @type {number} */ (reader.readInt32());
      msg.setTopLogprobs(value);
      break;
    case 29:
      var value = /** @type {number} */ (reader.readFloat());
      msg.setTopP(value);
      break;
    case 30:
      var value = /** @type {string} */ (reader.readString());
      msg.setUser(value);
      break;
    case 31:
      var value = /** @type {!proto.ondewo.s2t.Verbosity} */ (reader.readEnum());
      msg.setVerbosity(value);
      break;
    case 32:
      var value = new google_protobuf_struct_pb.Struct;
      reader.readMessage(value,google_protobuf_struct_pb.Struct.deserializeBinaryFromReader);
      msg.setExtraHeaders(value);
      break;
    case 33:
      var value = new google_protobuf_struct_pb.Struct;
      reader.readMessage(value,google_protobuf_struct_pb.Struct.deserializeBinaryFromReader);
      msg.setExtraQuery(value);
      break;
    case 34:
      var value = new google_protobuf_struct_pb.Struct;
      reader.readMessage(value,google_protobuf_struct_pb.Struct.deserializeBinaryFromReader);
      msg.setExtraBody(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.ondewo.s2t.OpenaiLlmOptions.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.ondewo.s2t.OpenaiLlmOptions} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.OpenaiLlmOptions.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = /** @type {string} */ (jspb.Message.getField(message, 1));
  if (f != null) {
    writer.writeString(
      1,
      f
    );
  }
  f = /** @type {string} */ (jspb.Message.getField(message, 2));
  if (f != null) {
    writer.writeString(
      2,
      f
    );
  }
  f = /** @type {string} */ (jspb.Message.getField(message, 3));
  if (f != null) {
    writer.writeString(
      3,
      f
    );
  }
  f = /** @type {string} */ (jspb.Message.getField(message, 4));
  if (f != null) {
    writer.writeString(
      4,
      f
    );
  }
  f = /** @type {string} */ (jspb.Message.getField(message, 5));
  if (f != null) {
    writer.writeString(
      5,
      f
    );
  }
  f = /** @type {string} */ (jspb.Message.getField(message, 6));
  if (f != null) {
    writer.writeString(
      6,
      f
    );
  }
  f = /** @type {number} */ (jspb.Message.getField(message, 7));
  if (f != null) {
    writer.writeFloat(
      7,
      f
    );
  }
  f = /** @type {number} */ (jspb.Message.getField(message, 8));
  if (f != null) {
    writer.writeInt32(
      8,
      f
    );
  }
  f = message.getDefaultHeadersMap(true);
  if (f && f.getLength() > 0) {
    f.serializeBinary(9, writer, jspb.BinaryWriter.prototype.writeString, jspb.BinaryWriter.prototype.writeString);
  }
  f = message.getDefaultQuery();
  if (f != null) {
    writer.writeMessage(
      10,
      f,
      google_protobuf_struct_pb.Struct.serializeBinaryToWriter
    );
  }
  f = /** @type {boolean} */ (jspb.Message.getField(message, 11));
  if (f != null) {
    writer.writeBool(
      11,
      f
    );
  }
  f = message.getModel();
  if (f.length > 0) {
    writer.writeString(
      12,
      f
    );
  }
  f = /** @type {number} */ (jspb.Message.getField(message, 13));
  if (f != null) {
    writer.writeFloat(
      13,
      f
    );
  }
  f = message.getLogitBiasMap(true);
  if (f && f.getLength() > 0) {
    f.serializeBinary(14, writer, jspb.BinaryWriter.prototype.writeString, jspb.BinaryWriter.prototype.writeInt32);
  }
  f = /** @type {boolean} */ (jspb.Message.getField(message, 15));
  if (f != null) {
    writer.writeBool(
      15,
      f
    );
  }
  f = /** @type {number} */ (jspb.Message.getField(message, 16));
  if (f != null) {
    writer.writeInt32(
      16,
      f
    );
  }
  f = /** @type {number} */ (jspb.Message.getField(message, 17));
  if (f != null) {
    writer.writeInt32(
      17,
      f
    );
  }
  f = message.getMetadata();
  if (f != null) {
    writer.writeMessage(
      18,
      f,
      google_protobuf_struct_pb.Struct.serializeBinaryToWriter
    );
  }
  f = /** @type {number} */ (jspb.Message.getField(message, 19));
  if (f != null) {
    writer.writeInt32(
      19,
      f
    );
  }
  f = /** @type {number} */ (jspb.Message.getField(message, 20));
  if (f != null) {
    writer.writeFloat(
      20,
      f
    );
  }
  f = /** @type {string} */ (jspb.Message.getField(message, 21));
  if (f != null) {
    writer.writeString(
      21,
      f
    );
  }
  f = /** @type {!proto.ondewo.s2t.ReasoningEffort} */ (jspb.Message.getField(message, 22));
  if (f != null) {
    writer.writeEnum(
      22,
      f
    );
  }
  f = /** @type {number} */ (jspb.Message.getField(message, 23));
  if (f != null) {
    writer.writeInt64(
      23,
      f
    );
  }
  f = /** @type {!proto.ondewo.s2t.ServiceTier} */ (jspb.Message.getField(message, 24));
  if (f != null) {
    writer.writeEnum(
      24,
      f
    );
  }
  f = message.getStopList();
  if (f.length > 0) {
    writer.writeRepeatedString(
      25,
      f
    );
  }
  f = /** @type {boolean} */ (jspb.Message.getField(message, 26));
  if (f != null) {
    writer.writeBool(
      26,
      f
    );
  }
  f = /** @type {number} */ (jspb.Message.getField(message, 27));
  if (f != null) {
    writer.writeFloat(
      27,
      f
    );
  }
  f = /** @type {number} */ (jspb.Message.getField(message, 28));
  if (f != null) {
    writer.writeInt32(
      28,
      f
    );
  }
  f = /** @type {number} */ (jspb.Message.getField(message, 29));
  if (f != null) {
    writer.writeFloat(
      29,
      f
    );
  }
  f = /** @type {string} */ (jspb.Message.getField(message, 30));
  if (f != null) {
    writer.writeString(
      30,
      f
    );
  }
  f = /** @type {!proto.ondewo.s2t.Verbosity} */ (jspb.Message.getField(message, 31));
  if (f != null) {
    writer.writeEnum(
      31,
      f
    );
  }
  f = message.getExtraHeaders();
  if (f != null) {
    writer.writeMessage(
      32,
      f,
      google_protobuf_struct_pb.Struct.serializeBinaryToWriter
    );
  }
  f = message.getExtraQuery();
  if (f != null) {
    writer.writeMessage(
      33,
      f,
      google_protobuf_struct_pb.Struct.serializeBinaryToWriter
    );
  }
  f = message.getExtraBody();
  if (f != null) {
    writer.writeMessage(
      34,
      f,
      google_protobuf_struct_pb.Struct.serializeBinaryToWriter
    );
  }
};


/**
 * optional string api_key = 1;
 * @return {string}
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.getApiKey = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 1, ""));
};


/**
 * @param {string} value
 * @return {!proto.ondewo.s2t.OpenaiLlmOptions} returns this
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.setApiKey = function(value) {
  return jspb.Message.setField(this, 1, value);
};


/**
 * Clears the field making it undefined.
 * @return {!proto.ondewo.s2t.OpenaiLlmOptions} returns this
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.clearApiKey = function() {
  return jspb.Message.setField(this, 1, undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.hasApiKey = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional string organization = 2;
 * @return {string}
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.getOrganization = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 2, ""));
};


/**
 * @param {string} value
 * @return {!proto.ondewo.s2t.OpenaiLlmOptions} returns this
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.setOrganization = function(value) {
  return jspb.Message.setField(this, 2, value);
};


/**
 * Clears the field making it undefined.
 * @return {!proto.ondewo.s2t.OpenaiLlmOptions} returns this
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.clearOrganization = function() {
  return jspb.Message.setField(this, 2, undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.hasOrganization = function() {
  return jspb.Message.getField(this, 2) != null;
};


/**
 * optional string project = 3;
 * @return {string}
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.getProject = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 3, ""));
};


/**
 * @param {string} value
 * @return {!proto.ondewo.s2t.OpenaiLlmOptions} returns this
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.setProject = function(value) {
  return jspb.Message.setField(this, 3, value);
};


/**
 * Clears the field making it undefined.
 * @return {!proto.ondewo.s2t.OpenaiLlmOptions} returns this
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.clearProject = function() {
  return jspb.Message.setField(this, 3, undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.hasProject = function() {
  return jspb.Message.getField(this, 3) != null;
};


/**
 * optional string webhook_secret = 4;
 * @return {string}
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.getWebhookSecret = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 4, ""));
};


/**
 * @param {string} value
 * @return {!proto.ondewo.s2t.OpenaiLlmOptions} returns this
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.setWebhookSecret = function(value) {
  return jspb.Message.setField(this, 4, value);
};


/**
 * Clears the field making it undefined.
 * @return {!proto.ondewo.s2t.OpenaiLlmOptions} returns this
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.clearWebhookSecret = function() {
  return jspb.Message.setField(this, 4, undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.hasWebhookSecret = function() {
  return jspb.Message.getField(this, 4) != null;
};


/**
 * optional string base_url = 5;
 * @return {string}
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.getBaseUrl = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 5, ""));
};


/**
 * @param {string} value
 * @return {!proto.ondewo.s2t.OpenaiLlmOptions} returns this
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.setBaseUrl = function(value) {
  return jspb.Message.setField(this, 5, value);
};


/**
 * Clears the field making it undefined.
 * @return {!proto.ondewo.s2t.OpenaiLlmOptions} returns this
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.clearBaseUrl = function() {
  return jspb.Message.setField(this, 5, undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.hasBaseUrl = function() {
  return jspb.Message.getField(this, 5) != null;
};


/**
 * optional string websocket_base_url = 6;
 * @return {string}
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.getWebsocketBaseUrl = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 6, ""));
};


/**
 * @param {string} value
 * @return {!proto.ondewo.s2t.OpenaiLlmOptions} returns this
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.setWebsocketBaseUrl = function(value) {
  return jspb.Message.setField(this, 6, value);
};


/**
 * Clears the field making it undefined.
 * @return {!proto.ondewo.s2t.OpenaiLlmOptions} returns this
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.clearWebsocketBaseUrl = function() {
  return jspb.Message.setField(this, 6, undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.hasWebsocketBaseUrl = function() {
  return jspb.Message.getField(this, 6) != null;
};


/**
 * optional float timeout = 7;
 * @return {number}
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.getTimeout = function() {
  return /** @type {number} */ (jspb.Message.getFloatingPointFieldWithDefault(this, 7, 0.0));
};


/**
 * @param {number} value
 * @return {!proto.ondewo.s2t.OpenaiLlmOptions} returns this
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.setTimeout = function(value) {
  return jspb.Message.setField(this, 7, value);
};


/**
 * Clears the field making it undefined.
 * @return {!proto.ondewo.s2t.OpenaiLlmOptions} returns this
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.clearTimeout = function() {
  return jspb.Message.setField(this, 7, undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.hasTimeout = function() {
  return jspb.Message.getField(this, 7) != null;
};


/**
 * optional int32 max_retries = 8;
 * @return {number}
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.getMaxRetries = function() {
  return /** @type {number} */ (jspb.Message.getFieldWithDefault(this, 8, 0));
};


/**
 * @param {number} value
 * @return {!proto.ondewo.s2t.OpenaiLlmOptions} returns this
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.setMaxRetries = function(value) {
  return jspb.Message.setField(this, 8, value);
};


/**
 * Clears the field making it undefined.
 * @return {!proto.ondewo.s2t.OpenaiLlmOptions} returns this
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.clearMaxRetries = function() {
  return jspb.Message.setField(this, 8, undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.hasMaxRetries = function() {
  return jspb.Message.getField(this, 8) != null;
};


/**
 * map<string, string> default_headers = 9;
 * @param {boolean=} opt_noLazyCreate Do not create the map if
 * empty, instead returning `undefined`
 * @return {!jspb.Map<string,string>}
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.getDefaultHeadersMap = function(opt_noLazyCreate) {
  return /** @type {!jspb.Map<string,string>} */ (
      jspb.Message.getMapField(this, 9, opt_noLazyCreate,
      null));
};


/**
 * Clears values from the map. The map will be non-null.
 * @return {!proto.ondewo.s2t.OpenaiLlmOptions} returns this
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.clearDefaultHeadersMap = function() {
  this.getDefaultHeadersMap().clear();
  return this;
};


/**
 * optional google.protobuf.Struct default_query = 10;
 * @return {?proto.google.protobuf.Struct}
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.getDefaultQuery = function() {
  return /** @type{?proto.google.protobuf.Struct} */ (
    jspb.Message.getWrapperField(this, google_protobuf_struct_pb.Struct, 10));
};


/**
 * @param {?proto.google.protobuf.Struct|undefined} value
 * @return {!proto.ondewo.s2t.OpenaiLlmOptions} returns this
*/
proto.ondewo.s2t.OpenaiLlmOptions.prototype.setDefaultQuery = function(value) {
  return jspb.Message.setWrapperField(this, 10, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.ondewo.s2t.OpenaiLlmOptions} returns this
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.clearDefaultQuery = function() {
  return this.setDefaultQuery(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.hasDefaultQuery = function() {
  return jspb.Message.getField(this, 10) != null;
};


/**
 * optional bool strict_response_validation = 11;
 * @return {boolean}
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.getStrictResponseValidation = function() {
  return /** @type {boolean} */ (jspb.Message.getBooleanFieldWithDefault(this, 11, false));
};


/**
 * @param {boolean} value
 * @return {!proto.ondewo.s2t.OpenaiLlmOptions} returns this
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.setStrictResponseValidation = function(value) {
  return jspb.Message.setField(this, 11, value);
};


/**
 * Clears the field making it undefined.
 * @return {!proto.ondewo.s2t.OpenaiLlmOptions} returns this
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.clearStrictResponseValidation = function() {
  return jspb.Message.setField(this, 11, undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.hasStrictResponseValidation = function() {
  return jspb.Message.getField(this, 11) != null;
};


/**
 * optional string model = 12;
 * @return {string}
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.getModel = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 12, ""));
};


/**
 * @param {string} value
 * @return {!proto.ondewo.s2t.OpenaiLlmOptions} returns this
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.setModel = function(value) {
  return jspb.Message.setProto3StringField(this, 12, value);
};


/**
 * optional float frequency_penalty = 13;
 * @return {number}
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.getFrequencyPenalty = function() {
  return /** @type {number} */ (jspb.Message.getFloatingPointFieldWithDefault(this, 13, 0.0));
};


/**
 * @param {number} value
 * @return {!proto.ondewo.s2t.OpenaiLlmOptions} returns this
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.setFrequencyPenalty = function(value) {
  return jspb.Message.setField(this, 13, value);
};


/**
 * Clears the field making it undefined.
 * @return {!proto.ondewo.s2t.OpenaiLlmOptions} returns this
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.clearFrequencyPenalty = function() {
  return jspb.Message.setField(this, 13, undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.hasFrequencyPenalty = function() {
  return jspb.Message.getField(this, 13) != null;
};


/**
 * map<string, int32> logit_bias = 14;
 * @param {boolean=} opt_noLazyCreate Do not create the map if
 * empty, instead returning `undefined`
 * @return {!jspb.Map<string,number>}
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.getLogitBiasMap = function(opt_noLazyCreate) {
  return /** @type {!jspb.Map<string,number>} */ (
      jspb.Message.getMapField(this, 14, opt_noLazyCreate,
      null));
};


/**
 * Clears values from the map. The map will be non-null.
 * @return {!proto.ondewo.s2t.OpenaiLlmOptions} returns this
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.clearLogitBiasMap = function() {
  this.getLogitBiasMap().clear();
  return this;
};


/**
 * optional bool logprobs = 15;
 * @return {boolean}
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.getLogprobs = function() {
  return /** @type {boolean} */ (jspb.Message.getBooleanFieldWithDefault(this, 15, false));
};


/**
 * @param {boolean} value
 * @return {!proto.ondewo.s2t.OpenaiLlmOptions} returns this
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.setLogprobs = function(value) {
  return jspb.Message.setField(this, 15, value);
};


/**
 * Clears the field making it undefined.
 * @return {!proto.ondewo.s2t.OpenaiLlmOptions} returns this
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.clearLogprobs = function() {
  return jspb.Message.setField(this, 15, undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.hasLogprobs = function() {
  return jspb.Message.getField(this, 15) != null;
};


/**
 * optional int32 max_completion_tokens = 16;
 * @return {number}
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.getMaxCompletionTokens = function() {
  return /** @type {number} */ (jspb.Message.getFieldWithDefault(this, 16, 0));
};


/**
 * @param {number} value
 * @return {!proto.ondewo.s2t.OpenaiLlmOptions} returns this
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.setMaxCompletionTokens = function(value) {
  return jspb.Message.setField(this, 16, value);
};


/**
 * Clears the field making it undefined.
 * @return {!proto.ondewo.s2t.OpenaiLlmOptions} returns this
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.clearMaxCompletionTokens = function() {
  return jspb.Message.setField(this, 16, undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.hasMaxCompletionTokens = function() {
  return jspb.Message.getField(this, 16) != null;
};


/**
 * optional int32 max_tokens = 17;
 * @return {number}
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.getMaxTokens = function() {
  return /** @type {number} */ (jspb.Message.getFieldWithDefault(this, 17, 0));
};


/**
 * @param {number} value
 * @return {!proto.ondewo.s2t.OpenaiLlmOptions} returns this
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.setMaxTokens = function(value) {
  return jspb.Message.setField(this, 17, value);
};


/**
 * Clears the field making it undefined.
 * @return {!proto.ondewo.s2t.OpenaiLlmOptions} returns this
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.clearMaxTokens = function() {
  return jspb.Message.setField(this, 17, undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.hasMaxTokens = function() {
  return jspb.Message.getField(this, 17) != null;
};


/**
 * optional google.protobuf.Struct metadata = 18;
 * @return {?proto.google.protobuf.Struct}
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.getMetadata = function() {
  return /** @type{?proto.google.protobuf.Struct} */ (
    jspb.Message.getWrapperField(this, google_protobuf_struct_pb.Struct, 18));
};


/**
 * @param {?proto.google.protobuf.Struct|undefined} value
 * @return {!proto.ondewo.s2t.OpenaiLlmOptions} returns this
*/
proto.ondewo.s2t.OpenaiLlmOptions.prototype.setMetadata = function(value) {
  return jspb.Message.setWrapperField(this, 18, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.ondewo.s2t.OpenaiLlmOptions} returns this
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.clearMetadata = function() {
  return this.setMetadata(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.hasMetadata = function() {
  return jspb.Message.getField(this, 18) != null;
};


/**
 * optional int32 n = 19;
 * @return {number}
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.getN = function() {
  return /** @type {number} */ (jspb.Message.getFieldWithDefault(this, 19, 0));
};


/**
 * @param {number} value
 * @return {!proto.ondewo.s2t.OpenaiLlmOptions} returns this
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.setN = function(value) {
  return jspb.Message.setField(this, 19, value);
};


/**
 * Clears the field making it undefined.
 * @return {!proto.ondewo.s2t.OpenaiLlmOptions} returns this
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.clearN = function() {
  return jspb.Message.setField(this, 19, undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.hasN = function() {
  return jspb.Message.getField(this, 19) != null;
};


/**
 * optional float presence_penalty = 20;
 * @return {number}
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.getPresencePenalty = function() {
  return /** @type {number} */ (jspb.Message.getFloatingPointFieldWithDefault(this, 20, 0.0));
};


/**
 * @param {number} value
 * @return {!proto.ondewo.s2t.OpenaiLlmOptions} returns this
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.setPresencePenalty = function(value) {
  return jspb.Message.setField(this, 20, value);
};


/**
 * Clears the field making it undefined.
 * @return {!proto.ondewo.s2t.OpenaiLlmOptions} returns this
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.clearPresencePenalty = function() {
  return jspb.Message.setField(this, 20, undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.hasPresencePenalty = function() {
  return jspb.Message.getField(this, 20) != null;
};


/**
 * optional string prompt_cache_key = 21;
 * @return {string}
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.getPromptCacheKey = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 21, ""));
};


/**
 * @param {string} value
 * @return {!proto.ondewo.s2t.OpenaiLlmOptions} returns this
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.setPromptCacheKey = function(value) {
  return jspb.Message.setField(this, 21, value);
};


/**
 * Clears the field making it undefined.
 * @return {!proto.ondewo.s2t.OpenaiLlmOptions} returns this
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.clearPromptCacheKey = function() {
  return jspb.Message.setField(this, 21, undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.hasPromptCacheKey = function() {
  return jspb.Message.getField(this, 21) != null;
};


/**
 * optional ReasoningEffort reasoning_effort = 22;
 * @return {!proto.ondewo.s2t.ReasoningEffort}
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.getReasoningEffort = function() {
  return /** @type {!proto.ondewo.s2t.ReasoningEffort} */ (jspb.Message.getFieldWithDefault(this, 22, 0));
};


/**
 * @param {!proto.ondewo.s2t.ReasoningEffort} value
 * @return {!proto.ondewo.s2t.OpenaiLlmOptions} returns this
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.setReasoningEffort = function(value) {
  return jspb.Message.setField(this, 22, value);
};


/**
 * Clears the field making it undefined.
 * @return {!proto.ondewo.s2t.OpenaiLlmOptions} returns this
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.clearReasoningEffort = function() {
  return jspb.Message.setField(this, 22, undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.hasReasoningEffort = function() {
  return jspb.Message.getField(this, 22) != null;
};


/**
 * optional int64 seed = 23;
 * @return {number}
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.getSeed = function() {
  return /** @type {number} */ (jspb.Message.getFieldWithDefault(this, 23, 0));
};


/**
 * @param {number} value
 * @return {!proto.ondewo.s2t.OpenaiLlmOptions} returns this
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.setSeed = function(value) {
  return jspb.Message.setField(this, 23, value);
};


/**
 * Clears the field making it undefined.
 * @return {!proto.ondewo.s2t.OpenaiLlmOptions} returns this
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.clearSeed = function() {
  return jspb.Message.setField(this, 23, undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.hasSeed = function() {
  return jspb.Message.getField(this, 23) != null;
};


/**
 * optional ServiceTier service_tier = 24;
 * @return {!proto.ondewo.s2t.ServiceTier}
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.getServiceTier = function() {
  return /** @type {!proto.ondewo.s2t.ServiceTier} */ (jspb.Message.getFieldWithDefault(this, 24, 0));
};


/**
 * @param {!proto.ondewo.s2t.ServiceTier} value
 * @return {!proto.ondewo.s2t.OpenaiLlmOptions} returns this
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.setServiceTier = function(value) {
  return jspb.Message.setField(this, 24, value);
};


/**
 * Clears the field making it undefined.
 * @return {!proto.ondewo.s2t.OpenaiLlmOptions} returns this
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.clearServiceTier = function() {
  return jspb.Message.setField(this, 24, undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.hasServiceTier = function() {
  return jspb.Message.getField(this, 24) != null;
};


/**
 * repeated string stop = 25;
 * @return {!Array<string>}
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.getStopList = function() {
  return /** @type {!Array<string>} */ (jspb.Message.getRepeatedField(this, 25));
};


/**
 * @param {!Array<string>} value
 * @return {!proto.ondewo.s2t.OpenaiLlmOptions} returns this
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.setStopList = function(value) {
  return jspb.Message.setField(this, 25, value || []);
};


/**
 * @param {string} value
 * @param {number=} opt_index
 * @return {!proto.ondewo.s2t.OpenaiLlmOptions} returns this
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.addStop = function(value, opt_index) {
  return jspb.Message.addToRepeatedField(this, 25, value, opt_index);
};


/**
 * Clears the list making it empty but non-null.
 * @return {!proto.ondewo.s2t.OpenaiLlmOptions} returns this
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.clearStopList = function() {
  return this.setStopList([]);
};


/**
 * optional bool store = 26;
 * @return {boolean}
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.getStore = function() {
  return /** @type {boolean} */ (jspb.Message.getBooleanFieldWithDefault(this, 26, false));
};


/**
 * @param {boolean} value
 * @return {!proto.ondewo.s2t.OpenaiLlmOptions} returns this
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.setStore = function(value) {
  return jspb.Message.setField(this, 26, value);
};


/**
 * Clears the field making it undefined.
 * @return {!proto.ondewo.s2t.OpenaiLlmOptions} returns this
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.clearStore = function() {
  return jspb.Message.setField(this, 26, undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.hasStore = function() {
  return jspb.Message.getField(this, 26) != null;
};


/**
 * optional float temperature = 27;
 * @return {number}
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.getTemperature = function() {
  return /** @type {number} */ (jspb.Message.getFloatingPointFieldWithDefault(this, 27, 0.0));
};


/**
 * @param {number} value
 * @return {!proto.ondewo.s2t.OpenaiLlmOptions} returns this
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.setTemperature = function(value) {
  return jspb.Message.setField(this, 27, value);
};


/**
 * Clears the field making it undefined.
 * @return {!proto.ondewo.s2t.OpenaiLlmOptions} returns this
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.clearTemperature = function() {
  return jspb.Message.setField(this, 27, undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.hasTemperature = function() {
  return jspb.Message.getField(this, 27) != null;
};


/**
 * optional int32 top_logprobs = 28;
 * @return {number}
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.getTopLogprobs = function() {
  return /** @type {number} */ (jspb.Message.getFieldWithDefault(this, 28, 0));
};


/**
 * @param {number} value
 * @return {!proto.ondewo.s2t.OpenaiLlmOptions} returns this
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.setTopLogprobs = function(value) {
  return jspb.Message.setField(this, 28, value);
};


/**
 * Clears the field making it undefined.
 * @return {!proto.ondewo.s2t.OpenaiLlmOptions} returns this
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.clearTopLogprobs = function() {
  return jspb.Message.setField(this, 28, undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.hasTopLogprobs = function() {
  return jspb.Message.getField(this, 28) != null;
};


/**
 * optional float top_p = 29;
 * @return {number}
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.getTopP = function() {
  return /** @type {number} */ (jspb.Message.getFloatingPointFieldWithDefault(this, 29, 0.0));
};


/**
 * @param {number} value
 * @return {!proto.ondewo.s2t.OpenaiLlmOptions} returns this
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.setTopP = function(value) {
  return jspb.Message.setField(this, 29, value);
};


/**
 * Clears the field making it undefined.
 * @return {!proto.ondewo.s2t.OpenaiLlmOptions} returns this
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.clearTopP = function() {
  return jspb.Message.setField(this, 29, undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.hasTopP = function() {
  return jspb.Message.getField(this, 29) != null;
};


/**
 * optional string user = 30;
 * @return {string}
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.getUser = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 30, ""));
};


/**
 * @param {string} value
 * @return {!proto.ondewo.s2t.OpenaiLlmOptions} returns this
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.setUser = function(value) {
  return jspb.Message.setField(this, 30, value);
};


/**
 * Clears the field making it undefined.
 * @return {!proto.ondewo.s2t.OpenaiLlmOptions} returns this
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.clearUser = function() {
  return jspb.Message.setField(this, 30, undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.hasUser = function() {
  return jspb.Message.getField(this, 30) != null;
};


/**
 * optional Verbosity verbosity = 31;
 * @return {!proto.ondewo.s2t.Verbosity}
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.getVerbosity = function() {
  return /** @type {!proto.ondewo.s2t.Verbosity} */ (jspb.Message.getFieldWithDefault(this, 31, 0));
};


/**
 * @param {!proto.ondewo.s2t.Verbosity} value
 * @return {!proto.ondewo.s2t.OpenaiLlmOptions} returns this
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.setVerbosity = function(value) {
  return jspb.Message.setField(this, 31, value);
};


/**
 * Clears the field making it undefined.
 * @return {!proto.ondewo.s2t.OpenaiLlmOptions} returns this
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.clearVerbosity = function() {
  return jspb.Message.setField(this, 31, undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.hasVerbosity = function() {
  return jspb.Message.getField(this, 31) != null;
};


/**
 * optional google.protobuf.Struct extra_headers = 32;
 * @return {?proto.google.protobuf.Struct}
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.getExtraHeaders = function() {
  return /** @type{?proto.google.protobuf.Struct} */ (
    jspb.Message.getWrapperField(this, google_protobuf_struct_pb.Struct, 32));
};


/**
 * @param {?proto.google.protobuf.Struct|undefined} value
 * @return {!proto.ondewo.s2t.OpenaiLlmOptions} returns this
*/
proto.ondewo.s2t.OpenaiLlmOptions.prototype.setExtraHeaders = function(value) {
  return jspb.Message.setWrapperField(this, 32, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.ondewo.s2t.OpenaiLlmOptions} returns this
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.clearExtraHeaders = function() {
  return this.setExtraHeaders(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.hasExtraHeaders = function() {
  return jspb.Message.getField(this, 32) != null;
};


/**
 * optional google.protobuf.Struct extra_query = 33;
 * @return {?proto.google.protobuf.Struct}
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.getExtraQuery = function() {
  return /** @type{?proto.google.protobuf.Struct} */ (
    jspb.Message.getWrapperField(this, google_protobuf_struct_pb.Struct, 33));
};


/**
 * @param {?proto.google.protobuf.Struct|undefined} value
 * @return {!proto.ondewo.s2t.OpenaiLlmOptions} returns this
*/
proto.ondewo.s2t.OpenaiLlmOptions.prototype.setExtraQuery = function(value) {
  return jspb.Message.setWrapperField(this, 33, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.ondewo.s2t.OpenaiLlmOptions} returns this
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.clearExtraQuery = function() {
  return this.setExtraQuery(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.hasExtraQuery = function() {
  return jspb.Message.getField(this, 33) != null;
};


/**
 * optional google.protobuf.Struct extra_body = 34;
 * @return {?proto.google.protobuf.Struct}
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.getExtraBody = function() {
  return /** @type{?proto.google.protobuf.Struct} */ (
    jspb.Message.getWrapperField(this, google_protobuf_struct_pb.Struct, 34));
};


/**
 * @param {?proto.google.protobuf.Struct|undefined} value
 * @return {!proto.ondewo.s2t.OpenaiLlmOptions} returns this
*/
proto.ondewo.s2t.OpenaiLlmOptions.prototype.setExtraBody = function(value) {
  return jspb.Message.setWrapperField(this, 34, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.ondewo.s2t.OpenaiLlmOptions} returns this
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.clearExtraBody = function() {
  return this.setExtraBody(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.OpenaiLlmOptions.prototype.hasExtraBody = function() {
  return jspb.Message.getField(this, 34) != null;
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.ondewo.s2t.VoiceActivityDetection.prototype.toObject = function(opt_includeInstance) {
  return proto.ondewo.s2t.VoiceActivityDetection.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.ondewo.s2t.VoiceActivityDetection} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.VoiceActivityDetection.toObject = function(includeInstance, msg) {
  var f, obj = {
active: jspb.Message.getFieldWithDefault(msg, 1, ""),
samplingRate: jspb.Message.getFieldWithDefault(msg, 2, 0),
pyannote: (f = msg.getPyannote()) && proto.ondewo.s2t.Pyannote.toObject(includeInstance, f),
silero: (f = msg.getSilero()) && proto.ondewo.s2t.Silero.toObject(includeInstance, f),
wespeakerTsd: (f = msg.getWespeakerTsd()) && proto.ondewo.s2t.WespeakerTsd.toObject(includeInstance, f),
vadMethod: jspb.Message.getFieldWithDefault(msg, 6, 0),
tsdMethod: jspb.Message.getFieldWithDefault(msg, 7, 0)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.ondewo.s2t.VoiceActivityDetection}
 */
proto.ondewo.s2t.VoiceActivityDetection.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.ondewo.s2t.VoiceActivityDetection;
  return proto.ondewo.s2t.VoiceActivityDetection.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.ondewo.s2t.VoiceActivityDetection} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.ondewo.s2t.VoiceActivityDetection}
 */
proto.ondewo.s2t.VoiceActivityDetection.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {string} */ (reader.readString());
      msg.setActive(value);
      break;
    case 2:
      var value = /** @type {number} */ (reader.readInt64());
      msg.setSamplingRate(value);
      break;
    case 3:
      var value = new proto.ondewo.s2t.Pyannote;
      reader.readMessage(value,proto.ondewo.s2t.Pyannote.deserializeBinaryFromReader);
      msg.setPyannote(value);
      break;
    case 4:
      var value = new proto.ondewo.s2t.Silero;
      reader.readMessage(value,proto.ondewo.s2t.Silero.deserializeBinaryFromReader);
      msg.setSilero(value);
      break;
    case 5:
      var value = new proto.ondewo.s2t.WespeakerTsd;
      reader.readMessage(value,proto.ondewo.s2t.WespeakerTsd.deserializeBinaryFromReader);
      msg.setWespeakerTsd(value);
      break;
    case 6:
      var value = /** @type {!proto.ondewo.s2t.VadMethod} */ (reader.readEnum());
      msg.setVadMethod(value);
      break;
    case 7:
      var value = /** @type {!proto.ondewo.s2t.TsdMethod} */ (reader.readEnum());
      msg.setTsdMethod(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.ondewo.s2t.VoiceActivityDetection.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.ondewo.s2t.VoiceActivityDetection.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.ondewo.s2t.VoiceActivityDetection} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.VoiceActivityDetection.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getActive();
  if (f.length > 0) {
    writer.writeString(
      1,
      f
    );
  }
  f = message.getSamplingRate();
  if (f !== 0) {
    writer.writeInt64(
      2,
      f
    );
  }
  f = message.getPyannote();
  if (f != null) {
    writer.writeMessage(
      3,
      f,
      proto.ondewo.s2t.Pyannote.serializeBinaryToWriter
    );
  }
  f = message.getSilero();
  if (f != null) {
    writer.writeMessage(
      4,
      f,
      proto.ondewo.s2t.Silero.serializeBinaryToWriter
    );
  }
  f = message.getWespeakerTsd();
  if (f != null) {
    writer.writeMessage(
      5,
      f,
      proto.ondewo.s2t.WespeakerTsd.serializeBinaryToWriter
    );
  }
  f = message.getVadMethod();
  if (f !== 0.0) {
    writer.writeEnum(
      6,
      f
    );
  }
  f = message.getTsdMethod();
  if (f !== 0.0) {
    writer.writeEnum(
      7,
      f
    );
  }
};


/**
 * optional string active = 1;
 * @return {string}
 */
proto.ondewo.s2t.VoiceActivityDetection.prototype.getActive = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 1, ""));
};


/**
 * @param {string} value
 * @return {!proto.ondewo.s2t.VoiceActivityDetection} returns this
 */
proto.ondewo.s2t.VoiceActivityDetection.prototype.setActive = function(value) {
  return jspb.Message.setProto3StringField(this, 1, value);
};


/**
 * optional int64 sampling_rate = 2;
 * @return {number}
 */
proto.ondewo.s2t.VoiceActivityDetection.prototype.getSamplingRate = function() {
  return /** @type {number} */ (jspb.Message.getFieldWithDefault(this, 2, 0));
};


/**
 * @param {number} value
 * @return {!proto.ondewo.s2t.VoiceActivityDetection} returns this
 */
proto.ondewo.s2t.VoiceActivityDetection.prototype.setSamplingRate = function(value) {
  return jspb.Message.setProto3IntField(this, 2, value);
};


/**
 * optional Pyannote pyannote = 3;
 * @return {?proto.ondewo.s2t.Pyannote}
 */
proto.ondewo.s2t.VoiceActivityDetection.prototype.getPyannote = function() {
  return /** @type{?proto.ondewo.s2t.Pyannote} */ (
    jspb.Message.getWrapperField(this, proto.ondewo.s2t.Pyannote, 3));
};


/**
 * @param {?proto.ondewo.s2t.Pyannote|undefined} value
 * @return {!proto.ondewo.s2t.VoiceActivityDetection} returns this
*/
proto.ondewo.s2t.VoiceActivityDetection.prototype.setPyannote = function(value) {
  return jspb.Message.setWrapperField(this, 3, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.ondewo.s2t.VoiceActivityDetection} returns this
 */
proto.ondewo.s2t.VoiceActivityDetection.prototype.clearPyannote = function() {
  return this.setPyannote(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.VoiceActivityDetection.prototype.hasPyannote = function() {
  return jspb.Message.getField(this, 3) != null;
};


/**
 * optional Silero silero = 4;
 * @return {?proto.ondewo.s2t.Silero}
 */
proto.ondewo.s2t.VoiceActivityDetection.prototype.getSilero = function() {
  return /** @type{?proto.ondewo.s2t.Silero} */ (
    jspb.Message.getWrapperField(this, proto.ondewo.s2t.Silero, 4));
};


/**
 * @param {?proto.ondewo.s2t.Silero|undefined} value
 * @return {!proto.ondewo.s2t.VoiceActivityDetection} returns this
*/
proto.ondewo.s2t.VoiceActivityDetection.prototype.setSilero = function(value) {
  return jspb.Message.setWrapperField(this, 4, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.ondewo.s2t.VoiceActivityDetection} returns this
 */
proto.ondewo.s2t.VoiceActivityDetection.prototype.clearSilero = function() {
  return this.setSilero(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.VoiceActivityDetection.prototype.hasSilero = function() {
  return jspb.Message.getField(this, 4) != null;
};


/**
 * optional WespeakerTsd wespeaker_tsd = 5;
 * @return {?proto.ondewo.s2t.WespeakerTsd}
 */
proto.ondewo.s2t.VoiceActivityDetection.prototype.getWespeakerTsd = function() {
  return /** @type{?proto.ondewo.s2t.WespeakerTsd} */ (
    jspb.Message.getWrapperField(this, proto.ondewo.s2t.WespeakerTsd, 5));
};


/**
 * @param {?proto.ondewo.s2t.WespeakerTsd|undefined} value
 * @return {!proto.ondewo.s2t.VoiceActivityDetection} returns this
*/
proto.ondewo.s2t.VoiceActivityDetection.prototype.setWespeakerTsd = function(value) {
  return jspb.Message.setWrapperField(this, 5, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.ondewo.s2t.VoiceActivityDetection} returns this
 */
proto.ondewo.s2t.VoiceActivityDetection.prototype.clearWespeakerTsd = function() {
  return this.setWespeakerTsd(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.VoiceActivityDetection.prototype.hasWespeakerTsd = function() {
  return jspb.Message.getField(this, 5) != null;
};


/**
 * optional VadMethod vad_method = 6;
 * @return {!proto.ondewo.s2t.VadMethod}
 */
proto.ondewo.s2t.VoiceActivityDetection.prototype.getVadMethod = function() {
  return /** @type {!proto.ondewo.s2t.VadMethod} */ (jspb.Message.getFieldWithDefault(this, 6, 0));
};


/**
 * @param {!proto.ondewo.s2t.VadMethod} value
 * @return {!proto.ondewo.s2t.VoiceActivityDetection} returns this
 */
proto.ondewo.s2t.VoiceActivityDetection.prototype.setVadMethod = function(value) {
  return jspb.Message.setProto3EnumField(this, 6, value);
};


/**
 * optional TsdMethod tsd_method = 7;
 * @return {!proto.ondewo.s2t.TsdMethod}
 */
proto.ondewo.s2t.VoiceActivityDetection.prototype.getTsdMethod = function() {
  return /** @type {!proto.ondewo.s2t.TsdMethod} */ (jspb.Message.getFieldWithDefault(this, 7, 0));
};


/**
 * @param {!proto.ondewo.s2t.TsdMethod} value
 * @return {!proto.ondewo.s2t.VoiceActivityDetection} returns this
 */
proto.ondewo.s2t.VoiceActivityDetection.prototype.setTsdMethod = function(value) {
  return jspb.Message.setProto3EnumField(this, 7, value);
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.ondewo.s2t.Pyannote.prototype.toObject = function(opt_includeInstance) {
  return proto.ondewo.s2t.Pyannote.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.ondewo.s2t.Pyannote} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.Pyannote.toObject = function(includeInstance, msg) {
  var f, obj = {
modelName: jspb.Message.getFieldWithDefault(msg, 1, ""),
minAudioSize: jspb.Message.getFieldWithDefault(msg, 2, 0),
minDurationOff: jspb.Message.getFloatingPointFieldWithDefault(msg, 3, 0.0),
minDurationOn: jspb.Message.getFloatingPointFieldWithDefault(msg, 4, 0.0),
tritonServerHost: jspb.Message.getFieldWithDefault(msg, 5, ""),
tritonServerPort: jspb.Message.getFieldWithDefault(msg, 6, 0)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.ondewo.s2t.Pyannote}
 */
proto.ondewo.s2t.Pyannote.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.ondewo.s2t.Pyannote;
  return proto.ondewo.s2t.Pyannote.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.ondewo.s2t.Pyannote} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.ondewo.s2t.Pyannote}
 */
proto.ondewo.s2t.Pyannote.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {string} */ (reader.readString());
      msg.setModelName(value);
      break;
    case 2:
      var value = /** @type {number} */ (reader.readInt64());
      msg.setMinAudioSize(value);
      break;
    case 3:
      var value = /** @type {number} */ (reader.readFloat());
      msg.setMinDurationOff(value);
      break;
    case 4:
      var value = /** @type {number} */ (reader.readFloat());
      msg.setMinDurationOn(value);
      break;
    case 5:
      var value = /** @type {string} */ (reader.readString());
      msg.setTritonServerHost(value);
      break;
    case 6:
      var value = /** @type {number} */ (reader.readInt64());
      msg.setTritonServerPort(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.ondewo.s2t.Pyannote.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.ondewo.s2t.Pyannote.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.ondewo.s2t.Pyannote} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.Pyannote.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getModelName();
  if (f.length > 0) {
    writer.writeString(
      1,
      f
    );
  }
  f = message.getMinAudioSize();
  if (f !== 0) {
    writer.writeInt64(
      2,
      f
    );
  }
  f = message.getMinDurationOff();
  if (f !== 0.0) {
    writer.writeFloat(
      3,
      f
    );
  }
  f = message.getMinDurationOn();
  if (f !== 0.0) {
    writer.writeFloat(
      4,
      f
    );
  }
  f = message.getTritonServerHost();
  if (f.length > 0) {
    writer.writeString(
      5,
      f
    );
  }
  f = message.getTritonServerPort();
  if (f !== 0) {
    writer.writeInt64(
      6,
      f
    );
  }
};


/**
 * optional string model_name = 1;
 * @return {string}
 */
proto.ondewo.s2t.Pyannote.prototype.getModelName = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 1, ""));
};


/**
 * @param {string} value
 * @return {!proto.ondewo.s2t.Pyannote} returns this
 */
proto.ondewo.s2t.Pyannote.prototype.setModelName = function(value) {
  return jspb.Message.setProto3StringField(this, 1, value);
};


/**
 * optional int64 min_audio_size = 2;
 * @return {number}
 */
proto.ondewo.s2t.Pyannote.prototype.getMinAudioSize = function() {
  return /** @type {number} */ (jspb.Message.getFieldWithDefault(this, 2, 0));
};


/**
 * @param {number} value
 * @return {!proto.ondewo.s2t.Pyannote} returns this
 */
proto.ondewo.s2t.Pyannote.prototype.setMinAudioSize = function(value) {
  return jspb.Message.setProto3IntField(this, 2, value);
};


/**
 * optional float min_duration_off = 3;
 * @return {number}
 */
proto.ondewo.s2t.Pyannote.prototype.getMinDurationOff = function() {
  return /** @type {number} */ (jspb.Message.getFloatingPointFieldWithDefault(this, 3, 0.0));
};


/**
 * @param {number} value
 * @return {!proto.ondewo.s2t.Pyannote} returns this
 */
proto.ondewo.s2t.Pyannote.prototype.setMinDurationOff = function(value) {
  return jspb.Message.setProto3FloatField(this, 3, value);
};


/**
 * optional float min_duration_on = 4;
 * @return {number}
 */
proto.ondewo.s2t.Pyannote.prototype.getMinDurationOn = function() {
  return /** @type {number} */ (jspb.Message.getFloatingPointFieldWithDefault(this, 4, 0.0));
};


/**
 * @param {number} value
 * @return {!proto.ondewo.s2t.Pyannote} returns this
 */
proto.ondewo.s2t.Pyannote.prototype.setMinDurationOn = function(value) {
  return jspb.Message.setProto3FloatField(this, 4, value);
};


/**
 * optional string triton_server_host = 5;
 * @return {string}
 */
proto.ondewo.s2t.Pyannote.prototype.getTritonServerHost = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 5, ""));
};


/**
 * @param {string} value
 * @return {!proto.ondewo.s2t.Pyannote} returns this
 */
proto.ondewo.s2t.Pyannote.prototype.setTritonServerHost = function(value) {
  return jspb.Message.setProto3StringField(this, 5, value);
};


/**
 * optional int64 triton_server_port = 6;
 * @return {number}
 */
proto.ondewo.s2t.Pyannote.prototype.getTritonServerPort = function() {
  return /** @type {number} */ (jspb.Message.getFieldWithDefault(this, 6, 0));
};


/**
 * @param {number} value
 * @return {!proto.ondewo.s2t.Pyannote} returns this
 */
proto.ondewo.s2t.Pyannote.prototype.setTritonServerPort = function(value) {
  return jspb.Message.setProto3IntField(this, 6, value);
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.ondewo.s2t.Silero.prototype.toObject = function(opt_includeInstance) {
  return proto.ondewo.s2t.Silero.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.ondewo.s2t.Silero} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.Silero.toObject = function(includeInstance, msg) {
  var f, obj = {
modelName: jspb.Message.getFieldWithDefault(msg, 1, ""),
minAudioSize: jspb.Message.getFieldWithDefault(msg, 2, 0),
threshold: (f = jspb.Message.getOptionalFloatingPointField(msg, 3)) == null ? undefined : f,
minSpeechDurationMs: (f = jspb.Message.getOptionalFloatingPointField(msg, 4)) == null ? undefined : f,
minSilenceDurationMs: (f = jspb.Message.getOptionalFloatingPointField(msg, 5)) == null ? undefined : f,
speechPadMs: (f = jspb.Message.getOptionalFloatingPointField(msg, 6)) == null ? undefined : f,
tritonServerHost: jspb.Message.getFieldWithDefault(msg, 7, ""),
tritonServerPort: jspb.Message.getFieldWithDefault(msg, 8, 0)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.ondewo.s2t.Silero}
 */
proto.ondewo.s2t.Silero.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.ondewo.s2t.Silero;
  return proto.ondewo.s2t.Silero.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.ondewo.s2t.Silero} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.ondewo.s2t.Silero}
 */
proto.ondewo.s2t.Silero.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {string} */ (reader.readString());
      msg.setModelName(value);
      break;
    case 2:
      var value = /** @type {number} */ (reader.readInt64());
      msg.setMinAudioSize(value);
      break;
    case 3:
      var value = /** @type {number} */ (reader.readFloat());
      msg.setThreshold(value);
      break;
    case 4:
      var value = /** @type {number} */ (reader.readFloat());
      msg.setMinSpeechDurationMs(value);
      break;
    case 5:
      var value = /** @type {number} */ (reader.readFloat());
      msg.setMinSilenceDurationMs(value);
      break;
    case 6:
      var value = /** @type {number} */ (reader.readFloat());
      msg.setSpeechPadMs(value);
      break;
    case 7:
      var value = /** @type {string} */ (reader.readString());
      msg.setTritonServerHost(value);
      break;
    case 8:
      var value = /** @type {number} */ (reader.readInt64());
      msg.setTritonServerPort(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.ondewo.s2t.Silero.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.ondewo.s2t.Silero.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.ondewo.s2t.Silero} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.Silero.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getModelName();
  if (f.length > 0) {
    writer.writeString(
      1,
      f
    );
  }
  f = message.getMinAudioSize();
  if (f !== 0) {
    writer.writeInt64(
      2,
      f
    );
  }
  f = /** @type {number} */ (jspb.Message.getField(message, 3));
  if (f != null) {
    writer.writeFloat(
      3,
      f
    );
  }
  f = /** @type {number} */ (jspb.Message.getField(message, 4));
  if (f != null) {
    writer.writeFloat(
      4,
      f
    );
  }
  f = /** @type {number} */ (jspb.Message.getField(message, 5));
  if (f != null) {
    writer.writeFloat(
      5,
      f
    );
  }
  f = /** @type {number} */ (jspb.Message.getField(message, 6));
  if (f != null) {
    writer.writeFloat(
      6,
      f
    );
  }
  f = message.getTritonServerHost();
  if (f.length > 0) {
    writer.writeString(
      7,
      f
    );
  }
  f = message.getTritonServerPort();
  if (f !== 0) {
    writer.writeInt64(
      8,
      f
    );
  }
};


/**
 * optional string model_name = 1;
 * @return {string}
 */
proto.ondewo.s2t.Silero.prototype.getModelName = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 1, ""));
};


/**
 * @param {string} value
 * @return {!proto.ondewo.s2t.Silero} returns this
 */
proto.ondewo.s2t.Silero.prototype.setModelName = function(value) {
  return jspb.Message.setProto3StringField(this, 1, value);
};


/**
 * optional int64 min_audio_size = 2;
 * @return {number}
 */
proto.ondewo.s2t.Silero.prototype.getMinAudioSize = function() {
  return /** @type {number} */ (jspb.Message.getFieldWithDefault(this, 2, 0));
};


/**
 * @param {number} value
 * @return {!proto.ondewo.s2t.Silero} returns this
 */
proto.ondewo.s2t.Silero.prototype.setMinAudioSize = function(value) {
  return jspb.Message.setProto3IntField(this, 2, value);
};


/**
 * optional float threshold = 3;
 * @return {number}
 */
proto.ondewo.s2t.Silero.prototype.getThreshold = function() {
  return /** @type {number} */ (jspb.Message.getFloatingPointFieldWithDefault(this, 3, 0.0));
};


/**
 * @param {number} value
 * @return {!proto.ondewo.s2t.Silero} returns this
 */
proto.ondewo.s2t.Silero.prototype.setThreshold = function(value) {
  return jspb.Message.setField(this, 3, value);
};


/**
 * Clears the field making it undefined.
 * @return {!proto.ondewo.s2t.Silero} returns this
 */
proto.ondewo.s2t.Silero.prototype.clearThreshold = function() {
  return jspb.Message.setField(this, 3, undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.Silero.prototype.hasThreshold = function() {
  return jspb.Message.getField(this, 3) != null;
};


/**
 * optional float min_speech_duration_ms = 4;
 * @return {number}
 */
proto.ondewo.s2t.Silero.prototype.getMinSpeechDurationMs = function() {
  return /** @type {number} */ (jspb.Message.getFloatingPointFieldWithDefault(this, 4, 0.0));
};


/**
 * @param {number} value
 * @return {!proto.ondewo.s2t.Silero} returns this
 */
proto.ondewo.s2t.Silero.prototype.setMinSpeechDurationMs = function(value) {
  return jspb.Message.setField(this, 4, value);
};


/**
 * Clears the field making it undefined.
 * @return {!proto.ondewo.s2t.Silero} returns this
 */
proto.ondewo.s2t.Silero.prototype.clearMinSpeechDurationMs = function() {
  return jspb.Message.setField(this, 4, undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.Silero.prototype.hasMinSpeechDurationMs = function() {
  return jspb.Message.getField(this, 4) != null;
};


/**
 * optional float min_silence_duration_ms = 5;
 * @return {number}
 */
proto.ondewo.s2t.Silero.prototype.getMinSilenceDurationMs = function() {
  return /** @type {number} */ (jspb.Message.getFloatingPointFieldWithDefault(this, 5, 0.0));
};


/**
 * @param {number} value
 * @return {!proto.ondewo.s2t.Silero} returns this
 */
proto.ondewo.s2t.Silero.prototype.setMinSilenceDurationMs = function(value) {
  return jspb.Message.setField(this, 5, value);
};


/**
 * Clears the field making it undefined.
 * @return {!proto.ondewo.s2t.Silero} returns this
 */
proto.ondewo.s2t.Silero.prototype.clearMinSilenceDurationMs = function() {
  return jspb.Message.setField(this, 5, undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.Silero.prototype.hasMinSilenceDurationMs = function() {
  return jspb.Message.getField(this, 5) != null;
};


/**
 * optional float speech_pad_ms = 6;
 * @return {number}
 */
proto.ondewo.s2t.Silero.prototype.getSpeechPadMs = function() {
  return /** @type {number} */ (jspb.Message.getFloatingPointFieldWithDefault(this, 6, 0.0));
};


/**
 * @param {number} value
 * @return {!proto.ondewo.s2t.Silero} returns this
 */
proto.ondewo.s2t.Silero.prototype.setSpeechPadMs = function(value) {
  return jspb.Message.setField(this, 6, value);
};


/**
 * Clears the field making it undefined.
 * @return {!proto.ondewo.s2t.Silero} returns this
 */
proto.ondewo.s2t.Silero.prototype.clearSpeechPadMs = function() {
  return jspb.Message.setField(this, 6, undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.Silero.prototype.hasSpeechPadMs = function() {
  return jspb.Message.getField(this, 6) != null;
};


/**
 * optional string triton_server_host = 7;
 * @return {string}
 */
proto.ondewo.s2t.Silero.prototype.getTritonServerHost = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 7, ""));
};


/**
 * @param {string} value
 * @return {!proto.ondewo.s2t.Silero} returns this
 */
proto.ondewo.s2t.Silero.prototype.setTritonServerHost = function(value) {
  return jspb.Message.setProto3StringField(this, 7, value);
};


/**
 * optional int64 triton_server_port = 8;
 * @return {number}
 */
proto.ondewo.s2t.Silero.prototype.getTritonServerPort = function() {
  return /** @type {number} */ (jspb.Message.getFieldWithDefault(this, 8, 0));
};


/**
 * @param {number} value
 * @return {!proto.ondewo.s2t.Silero} returns this
 */
proto.ondewo.s2t.Silero.prototype.setTritonServerPort = function(value) {
  return jspb.Message.setProto3IntField(this, 8, value);
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.ondewo.s2t.WespeakerTsd.prototype.toObject = function(opt_includeInstance) {
  return proto.ondewo.s2t.WespeakerTsd.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.ondewo.s2t.WespeakerTsd} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.WespeakerTsd.toObject = function(includeInstance, msg) {
  var f, obj = {
active: jspb.Message.getBooleanFieldWithDefault(msg, 1, false),
modelName: jspb.Message.getFieldWithDefault(msg, 2, ""),
tritonServerHost: jspb.Message.getFieldWithDefault(msg, 3, ""),
tritonServerPort: jspb.Message.getFieldWithDefault(msg, 4, 0),
similarityThreshold: (f = jspb.Message.getOptionalFloatingPointField(msg, 5)) == null ? undefined : f,
minAudioLength: (f = jspb.Message.getOptionalFloatingPointField(msg, 6)) == null ? undefined : f,
referenceMaxLength: jspb.Message.getFloatingPointFieldWithDefault(msg, 7, 0.0)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.ondewo.s2t.WespeakerTsd}
 */
proto.ondewo.s2t.WespeakerTsd.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.ondewo.s2t.WespeakerTsd;
  return proto.ondewo.s2t.WespeakerTsd.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.ondewo.s2t.WespeakerTsd} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.ondewo.s2t.WespeakerTsd}
 */
proto.ondewo.s2t.WespeakerTsd.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {boolean} */ (reader.readBool());
      msg.setActive(value);
      break;
    case 2:
      var value = /** @type {string} */ (reader.readString());
      msg.setModelName(value);
      break;
    case 3:
      var value = /** @type {string} */ (reader.readString());
      msg.setTritonServerHost(value);
      break;
    case 4:
      var value = /** @type {number} */ (reader.readInt64());
      msg.setTritonServerPort(value);
      break;
    case 5:
      var value = /** @type {number} */ (reader.readFloat());
      msg.setSimilarityThreshold(value);
      break;
    case 6:
      var value = /** @type {number} */ (reader.readFloat());
      msg.setMinAudioLength(value);
      break;
    case 7:
      var value = /** @type {number} */ (reader.readFloat());
      msg.setReferenceMaxLength(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.ondewo.s2t.WespeakerTsd.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.ondewo.s2t.WespeakerTsd.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.ondewo.s2t.WespeakerTsd} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.WespeakerTsd.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getActive();
  if (f) {
    writer.writeBool(
      1,
      f
    );
  }
  f = message.getModelName();
  if (f.length > 0) {
    writer.writeString(
      2,
      f
    );
  }
  f = message.getTritonServerHost();
  if (f.length > 0) {
    writer.writeString(
      3,
      f
    );
  }
  f = message.getTritonServerPort();
  if (f !== 0) {
    writer.writeInt64(
      4,
      f
    );
  }
  f = /** @type {number} */ (jspb.Message.getField(message, 5));
  if (f != null) {
    writer.writeFloat(
      5,
      f
    );
  }
  f = /** @type {number} */ (jspb.Message.getField(message, 6));
  if (f != null) {
    writer.writeFloat(
      6,
      f
    );
  }
  f = message.getReferenceMaxLength();
  if (f !== 0.0) {
    writer.writeFloat(
      7,
      f
    );
  }
};


/**
 * optional bool active = 1;
 * @return {boolean}
 */
proto.ondewo.s2t.WespeakerTsd.prototype.getActive = function() {
  return /** @type {boolean} */ (jspb.Message.getBooleanFieldWithDefault(this, 1, false));
};


/**
 * @param {boolean} value
 * @return {!proto.ondewo.s2t.WespeakerTsd} returns this
 */
proto.ondewo.s2t.WespeakerTsd.prototype.setActive = function(value) {
  return jspb.Message.setProto3BooleanField(this, 1, value);
};


/**
 * optional string model_name = 2;
 * @return {string}
 */
proto.ondewo.s2t.WespeakerTsd.prototype.getModelName = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 2, ""));
};


/**
 * @param {string} value
 * @return {!proto.ondewo.s2t.WespeakerTsd} returns this
 */
proto.ondewo.s2t.WespeakerTsd.prototype.setModelName = function(value) {
  return jspb.Message.setProto3StringField(this, 2, value);
};


/**
 * optional string triton_server_host = 3;
 * @return {string}
 */
proto.ondewo.s2t.WespeakerTsd.prototype.getTritonServerHost = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 3, ""));
};


/**
 * @param {string} value
 * @return {!proto.ondewo.s2t.WespeakerTsd} returns this
 */
proto.ondewo.s2t.WespeakerTsd.prototype.setTritonServerHost = function(value) {
  return jspb.Message.setProto3StringField(this, 3, value);
};


/**
 * optional int64 triton_server_port = 4;
 * @return {number}
 */
proto.ondewo.s2t.WespeakerTsd.prototype.getTritonServerPort = function() {
  return /** @type {number} */ (jspb.Message.getFieldWithDefault(this, 4, 0));
};


/**
 * @param {number} value
 * @return {!proto.ondewo.s2t.WespeakerTsd} returns this
 */
proto.ondewo.s2t.WespeakerTsd.prototype.setTritonServerPort = function(value) {
  return jspb.Message.setProto3IntField(this, 4, value);
};


/**
 * optional float similarity_threshold = 5;
 * @return {number}
 */
proto.ondewo.s2t.WespeakerTsd.prototype.getSimilarityThreshold = function() {
  return /** @type {number} */ (jspb.Message.getFloatingPointFieldWithDefault(this, 5, 0.0));
};


/**
 * @param {number} value
 * @return {!proto.ondewo.s2t.WespeakerTsd} returns this
 */
proto.ondewo.s2t.WespeakerTsd.prototype.setSimilarityThreshold = function(value) {
  return jspb.Message.setField(this, 5, value);
};


/**
 * Clears the field making it undefined.
 * @return {!proto.ondewo.s2t.WespeakerTsd} returns this
 */
proto.ondewo.s2t.WespeakerTsd.prototype.clearSimilarityThreshold = function() {
  return jspb.Message.setField(this, 5, undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.WespeakerTsd.prototype.hasSimilarityThreshold = function() {
  return jspb.Message.getField(this, 5) != null;
};


/**
 * optional float min_audio_length = 6;
 * @return {number}
 */
proto.ondewo.s2t.WespeakerTsd.prototype.getMinAudioLength = function() {
  return /** @type {number} */ (jspb.Message.getFloatingPointFieldWithDefault(this, 6, 0.0));
};


/**
 * @param {number} value
 * @return {!proto.ondewo.s2t.WespeakerTsd} returns this
 */
proto.ondewo.s2t.WespeakerTsd.prototype.setMinAudioLength = function(value) {
  return jspb.Message.setField(this, 6, value);
};


/**
 * Clears the field making it undefined.
 * @return {!proto.ondewo.s2t.WespeakerTsd} returns this
 */
proto.ondewo.s2t.WespeakerTsd.prototype.clearMinAudioLength = function() {
  return jspb.Message.setField(this, 6, undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.WespeakerTsd.prototype.hasMinAudioLength = function() {
  return jspb.Message.getField(this, 6) != null;
};


/**
 * optional float reference_max_length = 7;
 * @return {number}
 */
proto.ondewo.s2t.WespeakerTsd.prototype.getReferenceMaxLength = function() {
  return /** @type {number} */ (jspb.Message.getFloatingPointFieldWithDefault(this, 7, 0.0));
};


/**
 * @param {number} value
 * @return {!proto.ondewo.s2t.WespeakerTsd} returns this
 */
proto.ondewo.s2t.WespeakerTsd.prototype.setReferenceMaxLength = function(value) {
  return jspb.Message.setProto3FloatField(this, 7, value);
};



/**
 * List of repeated fields within this message type.
 * @private {!Array<number>}
 * @const
 */
proto.ondewo.s2t.PostProcessing.repeatedFields_ = [1];



if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.ondewo.s2t.PostProcessing.prototype.toObject = function(opt_includeInstance) {
  return proto.ondewo.s2t.PostProcessing.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.ondewo.s2t.PostProcessing} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.PostProcessing.toObject = function(includeInstance, msg) {
  var f, obj = {
pipelineList: (f = jspb.Message.getRepeatedField(msg, 1)) == null ? undefined : f,
postProcessors: (f = msg.getPostProcessors()) && proto.ondewo.s2t.PostProcessors.toObject(includeInstance, f)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.ondewo.s2t.PostProcessing}
 */
proto.ondewo.s2t.PostProcessing.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.ondewo.s2t.PostProcessing;
  return proto.ondewo.s2t.PostProcessing.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.ondewo.s2t.PostProcessing} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.ondewo.s2t.PostProcessing}
 */
proto.ondewo.s2t.PostProcessing.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {string} */ (reader.readString());
      msg.addPipeline(value);
      break;
    case 2:
      var value = new proto.ondewo.s2t.PostProcessors;
      reader.readMessage(value,proto.ondewo.s2t.PostProcessors.deserializeBinaryFromReader);
      msg.setPostProcessors(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.ondewo.s2t.PostProcessing.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.ondewo.s2t.PostProcessing.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.ondewo.s2t.PostProcessing} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.PostProcessing.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getPipelineList();
  if (f.length > 0) {
    writer.writeRepeatedString(
      1,
      f
    );
  }
  f = message.getPostProcessors();
  if (f != null) {
    writer.writeMessage(
      2,
      f,
      proto.ondewo.s2t.PostProcessors.serializeBinaryToWriter
    );
  }
};


/**
 * repeated string pipeline = 1;
 * @return {!Array<string>}
 */
proto.ondewo.s2t.PostProcessing.prototype.getPipelineList = function() {
  return /** @type {!Array<string>} */ (jspb.Message.getRepeatedField(this, 1));
};


/**
 * @param {!Array<string>} value
 * @return {!proto.ondewo.s2t.PostProcessing} returns this
 */
proto.ondewo.s2t.PostProcessing.prototype.setPipelineList = function(value) {
  return jspb.Message.setField(this, 1, value || []);
};


/**
 * @param {string} value
 * @param {number=} opt_index
 * @return {!proto.ondewo.s2t.PostProcessing} returns this
 */
proto.ondewo.s2t.PostProcessing.prototype.addPipeline = function(value, opt_index) {
  return jspb.Message.addToRepeatedField(this, 1, value, opt_index);
};


/**
 * Clears the list making it empty but non-null.
 * @return {!proto.ondewo.s2t.PostProcessing} returns this
 */
proto.ondewo.s2t.PostProcessing.prototype.clearPipelineList = function() {
  return this.setPipelineList([]);
};


/**
 * optional PostProcessors post_processors = 2;
 * @return {?proto.ondewo.s2t.PostProcessors}
 */
proto.ondewo.s2t.PostProcessing.prototype.getPostProcessors = function() {
  return /** @type{?proto.ondewo.s2t.PostProcessors} */ (
    jspb.Message.getWrapperField(this, proto.ondewo.s2t.PostProcessors, 2));
};


/**
 * @param {?proto.ondewo.s2t.PostProcessors|undefined} value
 * @return {!proto.ondewo.s2t.PostProcessing} returns this
*/
proto.ondewo.s2t.PostProcessing.prototype.setPostProcessors = function(value) {
  return jspb.Message.setWrapperField(this, 2, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.ondewo.s2t.PostProcessing} returns this
 */
proto.ondewo.s2t.PostProcessing.prototype.clearPostProcessors = function() {
  return this.setPostProcessors(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.PostProcessing.prototype.hasPostProcessors = function() {
  return jspb.Message.getField(this, 2) != null;
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.ondewo.s2t.PostProcessors.prototype.toObject = function(opt_includeInstance) {
  return proto.ondewo.s2t.PostProcessors.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.ondewo.s2t.PostProcessors} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.PostProcessors.toObject = function(includeInstance, msg) {
  var f, obj = {
symSpell: (f = msg.getSymSpell()) && proto.ondewo.s2t.SymSpell.toObject(includeInstance, f),
normalization: (f = msg.getNormalization()) && proto.ondewo.s2t.S2tNormalization.toObject(includeInstance, f),
llmPostProcessing: (f = msg.getLlmPostProcessing()) && proto.ondewo.s2t.S2tLlmPostProcessing.toObject(includeInstance, f)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.ondewo.s2t.PostProcessors}
 */
proto.ondewo.s2t.PostProcessors.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.ondewo.s2t.PostProcessors;
  return proto.ondewo.s2t.PostProcessors.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.ondewo.s2t.PostProcessors} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.ondewo.s2t.PostProcessors}
 */
proto.ondewo.s2t.PostProcessors.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new proto.ondewo.s2t.SymSpell;
      reader.readMessage(value,proto.ondewo.s2t.SymSpell.deserializeBinaryFromReader);
      msg.setSymSpell(value);
      break;
    case 2:
      var value = new proto.ondewo.s2t.S2tNormalization;
      reader.readMessage(value,proto.ondewo.s2t.S2tNormalization.deserializeBinaryFromReader);
      msg.setNormalization(value);
      break;
    case 3:
      var value = new proto.ondewo.s2t.S2tLlmPostProcessing;
      reader.readMessage(value,proto.ondewo.s2t.S2tLlmPostProcessing.deserializeBinaryFromReader);
      msg.setLlmPostProcessing(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.ondewo.s2t.PostProcessors.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.ondewo.s2t.PostProcessors.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.ondewo.s2t.PostProcessors} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.PostProcessors.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getSymSpell();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      proto.ondewo.s2t.SymSpell.serializeBinaryToWriter
    );
  }
  f = message.getNormalization();
  if (f != null) {
    writer.writeMessage(
      2,
      f,
      proto.ondewo.s2t.S2tNormalization.serializeBinaryToWriter
    );
  }
  f = message.getLlmPostProcessing();
  if (f != null) {
    writer.writeMessage(
      3,
      f,
      proto.ondewo.s2t.S2tLlmPostProcessing.serializeBinaryToWriter
    );
  }
};


/**
 * optional SymSpell sym_spell = 1;
 * @return {?proto.ondewo.s2t.SymSpell}
 */
proto.ondewo.s2t.PostProcessors.prototype.getSymSpell = function() {
  return /** @type{?proto.ondewo.s2t.SymSpell} */ (
    jspb.Message.getWrapperField(this, proto.ondewo.s2t.SymSpell, 1));
};


/**
 * @param {?proto.ondewo.s2t.SymSpell|undefined} value
 * @return {!proto.ondewo.s2t.PostProcessors} returns this
*/
proto.ondewo.s2t.PostProcessors.prototype.setSymSpell = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.ondewo.s2t.PostProcessors} returns this
 */
proto.ondewo.s2t.PostProcessors.prototype.clearSymSpell = function() {
  return this.setSymSpell(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.PostProcessors.prototype.hasSymSpell = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional S2tNormalization normalization = 2;
 * @return {?proto.ondewo.s2t.S2tNormalization}
 */
proto.ondewo.s2t.PostProcessors.prototype.getNormalization = function() {
  return /** @type{?proto.ondewo.s2t.S2tNormalization} */ (
    jspb.Message.getWrapperField(this, proto.ondewo.s2t.S2tNormalization, 2));
};


/**
 * @param {?proto.ondewo.s2t.S2tNormalization|undefined} value
 * @return {!proto.ondewo.s2t.PostProcessors} returns this
*/
proto.ondewo.s2t.PostProcessors.prototype.setNormalization = function(value) {
  return jspb.Message.setWrapperField(this, 2, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.ondewo.s2t.PostProcessors} returns this
 */
proto.ondewo.s2t.PostProcessors.prototype.clearNormalization = function() {
  return this.setNormalization(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.PostProcessors.prototype.hasNormalization = function() {
  return jspb.Message.getField(this, 2) != null;
};


/**
 * optional S2tLlmPostProcessing llm_post_processing = 3;
 * @return {?proto.ondewo.s2t.S2tLlmPostProcessing}
 */
proto.ondewo.s2t.PostProcessors.prototype.getLlmPostProcessing = function() {
  return /** @type{?proto.ondewo.s2t.S2tLlmPostProcessing} */ (
    jspb.Message.getWrapperField(this, proto.ondewo.s2t.S2tLlmPostProcessing, 3));
};


/**
 * @param {?proto.ondewo.s2t.S2tLlmPostProcessing|undefined} value
 * @return {!proto.ondewo.s2t.PostProcessors} returns this
*/
proto.ondewo.s2t.PostProcessors.prototype.setLlmPostProcessing = function(value) {
  return jspb.Message.setWrapperField(this, 3, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.ondewo.s2t.PostProcessors} returns this
 */
proto.ondewo.s2t.PostProcessors.prototype.clearLlmPostProcessing = function() {
  return this.setLlmPostProcessing(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.PostProcessors.prototype.hasLlmPostProcessing = function() {
  return jspb.Message.getField(this, 3) != null;
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.ondewo.s2t.SymSpell.prototype.toObject = function(opt_includeInstance) {
  return proto.ondewo.s2t.SymSpell.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.ondewo.s2t.SymSpell} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.SymSpell.toObject = function(includeInstance, msg) {
  var f, obj = {
dictPath: jspb.Message.getFieldWithDefault(msg, 1, ""),
maxDictionaryEditDistance: jspb.Message.getFieldWithDefault(msg, 2, 0),
prefixLength: jspb.Message.getFieldWithDefault(msg, 3, 0)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.ondewo.s2t.SymSpell}
 */
proto.ondewo.s2t.SymSpell.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.ondewo.s2t.SymSpell;
  return proto.ondewo.s2t.SymSpell.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.ondewo.s2t.SymSpell} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.ondewo.s2t.SymSpell}
 */
proto.ondewo.s2t.SymSpell.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {string} */ (reader.readString());
      msg.setDictPath(value);
      break;
    case 2:
      var value = /** @type {number} */ (reader.readInt64());
      msg.setMaxDictionaryEditDistance(value);
      break;
    case 3:
      var value = /** @type {number} */ (reader.readInt64());
      msg.setPrefixLength(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.ondewo.s2t.SymSpell.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.ondewo.s2t.SymSpell.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.ondewo.s2t.SymSpell} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.SymSpell.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getDictPath();
  if (f.length > 0) {
    writer.writeString(
      1,
      f
    );
  }
  f = message.getMaxDictionaryEditDistance();
  if (f !== 0) {
    writer.writeInt64(
      2,
      f
    );
  }
  f = message.getPrefixLength();
  if (f !== 0) {
    writer.writeInt64(
      3,
      f
    );
  }
};


/**
 * optional string dict_path = 1;
 * @return {string}
 */
proto.ondewo.s2t.SymSpell.prototype.getDictPath = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 1, ""));
};


/**
 * @param {string} value
 * @return {!proto.ondewo.s2t.SymSpell} returns this
 */
proto.ondewo.s2t.SymSpell.prototype.setDictPath = function(value) {
  return jspb.Message.setProto3StringField(this, 1, value);
};


/**
 * optional int64 max_dictionary_edit_distance = 2;
 * @return {number}
 */
proto.ondewo.s2t.SymSpell.prototype.getMaxDictionaryEditDistance = function() {
  return /** @type {number} */ (jspb.Message.getFieldWithDefault(this, 2, 0));
};


/**
 * @param {number} value
 * @return {!proto.ondewo.s2t.SymSpell} returns this
 */
proto.ondewo.s2t.SymSpell.prototype.setMaxDictionaryEditDistance = function(value) {
  return jspb.Message.setProto3IntField(this, 2, value);
};


/**
 * optional int64 prefix_length = 3;
 * @return {number}
 */
proto.ondewo.s2t.SymSpell.prototype.getPrefixLength = function() {
  return /** @type {number} */ (jspb.Message.getFieldWithDefault(this, 3, 0));
};


/**
 * @param {number} value
 * @return {!proto.ondewo.s2t.SymSpell} returns this
 */
proto.ondewo.s2t.SymSpell.prototype.setPrefixLength = function(value) {
  return jspb.Message.setProto3IntField(this, 3, value);
};



/**
 * List of repeated fields within this message type.
 * @private {!Array<number>}
 * @const
 */
proto.ondewo.s2t.S2tNormalization.repeatedFields_ = [2];



if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.ondewo.s2t.S2tNormalization.prototype.toObject = function(opt_includeInstance) {
  return proto.ondewo.s2t.S2tNormalization.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.ondewo.s2t.S2tNormalization} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.S2tNormalization.toObject = function(includeInstance, msg) {
  var f, obj = {
language: jspb.Message.getFieldWithDefault(msg, 1, ""),
pipelineList: (f = jspb.Message.getRepeatedField(msg, 2)) == null ? undefined : f
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.ondewo.s2t.S2tNormalization}
 */
proto.ondewo.s2t.S2tNormalization.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.ondewo.s2t.S2tNormalization;
  return proto.ondewo.s2t.S2tNormalization.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.ondewo.s2t.S2tNormalization} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.ondewo.s2t.S2tNormalization}
 */
proto.ondewo.s2t.S2tNormalization.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {string} */ (reader.readString());
      msg.setLanguage(value);
      break;
    case 2:
      var value = /** @type {string} */ (reader.readString());
      msg.addPipeline(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.ondewo.s2t.S2tNormalization.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.ondewo.s2t.S2tNormalization.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.ondewo.s2t.S2tNormalization} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.S2tNormalization.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getLanguage();
  if (f.length > 0) {
    writer.writeString(
      1,
      f
    );
  }
  f = message.getPipelineList();
  if (f.length > 0) {
    writer.writeRepeatedString(
      2,
      f
    );
  }
};


/**
 * optional string language = 1;
 * @return {string}
 */
proto.ondewo.s2t.S2tNormalization.prototype.getLanguage = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 1, ""));
};


/**
 * @param {string} value
 * @return {!proto.ondewo.s2t.S2tNormalization} returns this
 */
proto.ondewo.s2t.S2tNormalization.prototype.setLanguage = function(value) {
  return jspb.Message.setProto3StringField(this, 1, value);
};


/**
 * repeated string pipeline = 2;
 * @return {!Array<string>}
 */
proto.ondewo.s2t.S2tNormalization.prototype.getPipelineList = function() {
  return /** @type {!Array<string>} */ (jspb.Message.getRepeatedField(this, 2));
};


/**
 * @param {!Array<string>} value
 * @return {!proto.ondewo.s2t.S2tNormalization} returns this
 */
proto.ondewo.s2t.S2tNormalization.prototype.setPipelineList = function(value) {
  return jspb.Message.setField(this, 2, value || []);
};


/**
 * @param {string} value
 * @param {number=} opt_index
 * @return {!proto.ondewo.s2t.S2tNormalization} returns this
 */
proto.ondewo.s2t.S2tNormalization.prototype.addPipeline = function(value, opt_index) {
  return jspb.Message.addToRepeatedField(this, 2, value, opt_index);
};


/**
 * Clears the list making it empty but non-null.
 * @return {!proto.ondewo.s2t.S2tNormalization} returns this
 */
proto.ondewo.s2t.S2tNormalization.prototype.clearPipelineList = function() {
  return this.setPipelineList([]);
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.ondewo.s2t.S2tLlmPostProcessing.prototype.toObject = function(opt_includeInstance) {
  return proto.ondewo.s2t.S2tLlmPostProcessing.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.ondewo.s2t.S2tLlmPostProcessing} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.S2tLlmPostProcessing.toObject = function(includeInstance, msg) {
  var f, obj = {
s2tLlmPostProcessingOpenaiOptions: (f = msg.getS2tLlmPostProcessingOpenaiOptions()) && proto.ondewo.s2t.OpenaiLlmOptions.toObject(includeInstance, f),
s2tLlmPostProcessingSystemPrompt: (f = jspb.Message.getField(msg, 2)) == null ? undefined : f,
s2tLlmPostProcessingEndingPrompt: (f = jspb.Message.getField(msg, 3)) == null ? undefined : f,
s2tLlmPostProcessingCasingOptions: (f = msg.getS2tLlmPostProcessingCasingOptions()) && proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions.toObject(includeInstance, f),
s2tLlmPostProcessingPunctuationOptions: (f = msg.getS2tLlmPostProcessingPunctuationOptions()) && proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions.toObject(includeInstance, f),
s2tLlmPostProcessingSpellingCorrectionOptions: (f = msg.getS2tLlmPostProcessingSpellingCorrectionOptions()) && proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions.toObject(includeInstance, f),
s2tLlmPostProcessingSemanticCorrectionOptions: (f = msg.getS2tLlmPostProcessingSemanticCorrectionOptions()) && proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions.toObject(includeInstance, f),
s2tLlmPostProcessingTranslationOptions: (f = msg.getS2tLlmPostProcessingTranslationOptions()) && proto.ondewo.s2t.S2tLlmPostProcessingTranslationOptions.toObject(includeInstance, f),
s2tLlmPostProcessingInverseNormalizationOptions: (f = msg.getS2tLlmPostProcessingInverseNormalizationOptions()) && proto.ondewo.s2t.S2tLlmPostProcessingInverseNormalizationOptions.toObject(includeInstance, f),
s2tLlmPostProcessingNormalizationOptions: (f = msg.getS2tLlmPostProcessingNormalizationOptions()) && proto.ondewo.s2t.S2tLlmPostProcessingNormalizationOptions.toObject(includeInstance, f),
s2tLlmPostProcessingSummarizationOptions: (f = msg.getS2tLlmPostProcessingSummarizationOptions()) && proto.ondewo.s2t.S2tLlmPostProcessingSummarizationOptions.toObject(includeInstance, f),
s2tLlmPostProcessingUserPromptOptions: (f = msg.getS2tLlmPostProcessingUserPromptOptions()) && proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions.toObject(includeInstance, f)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.ondewo.s2t.S2tLlmPostProcessing}
 */
proto.ondewo.s2t.S2tLlmPostProcessing.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.ondewo.s2t.S2tLlmPostProcessing;
  return proto.ondewo.s2t.S2tLlmPostProcessing.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.ondewo.s2t.S2tLlmPostProcessing} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.ondewo.s2t.S2tLlmPostProcessing}
 */
proto.ondewo.s2t.S2tLlmPostProcessing.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new proto.ondewo.s2t.OpenaiLlmOptions;
      reader.readMessage(value,proto.ondewo.s2t.OpenaiLlmOptions.deserializeBinaryFromReader);
      msg.setS2tLlmPostProcessingOpenaiOptions(value);
      break;
    case 2:
      var value = /** @type {string} */ (reader.readString());
      msg.setS2tLlmPostProcessingSystemPrompt(value);
      break;
    case 3:
      var value = /** @type {string} */ (reader.readString());
      msg.setS2tLlmPostProcessingEndingPrompt(value);
      break;
    case 4:
      var value = new proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions;
      reader.readMessage(value,proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions.deserializeBinaryFromReader);
      msg.setS2tLlmPostProcessingCasingOptions(value);
      break;
    case 5:
      var value = new proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions;
      reader.readMessage(value,proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions.deserializeBinaryFromReader);
      msg.setS2tLlmPostProcessingPunctuationOptions(value);
      break;
    case 6:
      var value = new proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions;
      reader.readMessage(value,proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions.deserializeBinaryFromReader);
      msg.setS2tLlmPostProcessingSpellingCorrectionOptions(value);
      break;
    case 7:
      var value = new proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions;
      reader.readMessage(value,proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions.deserializeBinaryFromReader);
      msg.setS2tLlmPostProcessingSemanticCorrectionOptions(value);
      break;
    case 8:
      var value = new proto.ondewo.s2t.S2tLlmPostProcessingTranslationOptions;
      reader.readMessage(value,proto.ondewo.s2t.S2tLlmPostProcessingTranslationOptions.deserializeBinaryFromReader);
      msg.setS2tLlmPostProcessingTranslationOptions(value);
      break;
    case 9:
      var value = new proto.ondewo.s2t.S2tLlmPostProcessingInverseNormalizationOptions;
      reader.readMessage(value,proto.ondewo.s2t.S2tLlmPostProcessingInverseNormalizationOptions.deserializeBinaryFromReader);
      msg.setS2tLlmPostProcessingInverseNormalizationOptions(value);
      break;
    case 10:
      var value = new proto.ondewo.s2t.S2tLlmPostProcessingNormalizationOptions;
      reader.readMessage(value,proto.ondewo.s2t.S2tLlmPostProcessingNormalizationOptions.deserializeBinaryFromReader);
      msg.setS2tLlmPostProcessingNormalizationOptions(value);
      break;
    case 11:
      var value = new proto.ondewo.s2t.S2tLlmPostProcessingSummarizationOptions;
      reader.readMessage(value,proto.ondewo.s2t.S2tLlmPostProcessingSummarizationOptions.deserializeBinaryFromReader);
      msg.setS2tLlmPostProcessingSummarizationOptions(value);
      break;
    case 12:
      var value = new proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions;
      reader.readMessage(value,proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions.deserializeBinaryFromReader);
      msg.setS2tLlmPostProcessingUserPromptOptions(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.ondewo.s2t.S2tLlmPostProcessing.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.ondewo.s2t.S2tLlmPostProcessing.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.ondewo.s2t.S2tLlmPostProcessing} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.S2tLlmPostProcessing.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getS2tLlmPostProcessingOpenaiOptions();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      proto.ondewo.s2t.OpenaiLlmOptions.serializeBinaryToWriter
    );
  }
  f = /** @type {string} */ (jspb.Message.getField(message, 2));
  if (f != null) {
    writer.writeString(
      2,
      f
    );
  }
  f = /** @type {string} */ (jspb.Message.getField(message, 3));
  if (f != null) {
    writer.writeString(
      3,
      f
    );
  }
  f = message.getS2tLlmPostProcessingCasingOptions();
  if (f != null) {
    writer.writeMessage(
      4,
      f,
      proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions.serializeBinaryToWriter
    );
  }
  f = message.getS2tLlmPostProcessingPunctuationOptions();
  if (f != null) {
    writer.writeMessage(
      5,
      f,
      proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions.serializeBinaryToWriter
    );
  }
  f = message.getS2tLlmPostProcessingSpellingCorrectionOptions();
  if (f != null) {
    writer.writeMessage(
      6,
      f,
      proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions.serializeBinaryToWriter
    );
  }
  f = message.getS2tLlmPostProcessingSemanticCorrectionOptions();
  if (f != null) {
    writer.writeMessage(
      7,
      f,
      proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions.serializeBinaryToWriter
    );
  }
  f = message.getS2tLlmPostProcessingTranslationOptions();
  if (f != null) {
    writer.writeMessage(
      8,
      f,
      proto.ondewo.s2t.S2tLlmPostProcessingTranslationOptions.serializeBinaryToWriter
    );
  }
  f = message.getS2tLlmPostProcessingInverseNormalizationOptions();
  if (f != null) {
    writer.writeMessage(
      9,
      f,
      proto.ondewo.s2t.S2tLlmPostProcessingInverseNormalizationOptions.serializeBinaryToWriter
    );
  }
  f = message.getS2tLlmPostProcessingNormalizationOptions();
  if (f != null) {
    writer.writeMessage(
      10,
      f,
      proto.ondewo.s2t.S2tLlmPostProcessingNormalizationOptions.serializeBinaryToWriter
    );
  }
  f = message.getS2tLlmPostProcessingSummarizationOptions();
  if (f != null) {
    writer.writeMessage(
      11,
      f,
      proto.ondewo.s2t.S2tLlmPostProcessingSummarizationOptions.serializeBinaryToWriter
    );
  }
  f = message.getS2tLlmPostProcessingUserPromptOptions();
  if (f != null) {
    writer.writeMessage(
      12,
      f,
      proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions.serializeBinaryToWriter
    );
  }
};


/**
 * optional OpenaiLlmOptions s2t_llm_post_processing_openai_options = 1;
 * @return {?proto.ondewo.s2t.OpenaiLlmOptions}
 */
proto.ondewo.s2t.S2tLlmPostProcessing.prototype.getS2tLlmPostProcessingOpenaiOptions = function() {
  return /** @type{?proto.ondewo.s2t.OpenaiLlmOptions} */ (
    jspb.Message.getWrapperField(this, proto.ondewo.s2t.OpenaiLlmOptions, 1));
};


/**
 * @param {?proto.ondewo.s2t.OpenaiLlmOptions|undefined} value
 * @return {!proto.ondewo.s2t.S2tLlmPostProcessing} returns this
*/
proto.ondewo.s2t.S2tLlmPostProcessing.prototype.setS2tLlmPostProcessingOpenaiOptions = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.ondewo.s2t.S2tLlmPostProcessing} returns this
 */
proto.ondewo.s2t.S2tLlmPostProcessing.prototype.clearS2tLlmPostProcessingOpenaiOptions = function() {
  return this.setS2tLlmPostProcessingOpenaiOptions(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.S2tLlmPostProcessing.prototype.hasS2tLlmPostProcessingOpenaiOptions = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional string s2t_llm_post_processing_system_prompt = 2;
 * @return {string}
 */
proto.ondewo.s2t.S2tLlmPostProcessing.prototype.getS2tLlmPostProcessingSystemPrompt = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 2, ""));
};


/**
 * @param {string} value
 * @return {!proto.ondewo.s2t.S2tLlmPostProcessing} returns this
 */
proto.ondewo.s2t.S2tLlmPostProcessing.prototype.setS2tLlmPostProcessingSystemPrompt = function(value) {
  return jspb.Message.setField(this, 2, value);
};


/**
 * Clears the field making it undefined.
 * @return {!proto.ondewo.s2t.S2tLlmPostProcessing} returns this
 */
proto.ondewo.s2t.S2tLlmPostProcessing.prototype.clearS2tLlmPostProcessingSystemPrompt = function() {
  return jspb.Message.setField(this, 2, undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.S2tLlmPostProcessing.prototype.hasS2tLlmPostProcessingSystemPrompt = function() {
  return jspb.Message.getField(this, 2) != null;
};


/**
 * optional string s2t_llm_post_processing_ending_prompt = 3;
 * @return {string}
 */
proto.ondewo.s2t.S2tLlmPostProcessing.prototype.getS2tLlmPostProcessingEndingPrompt = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 3, ""));
};


/**
 * @param {string} value
 * @return {!proto.ondewo.s2t.S2tLlmPostProcessing} returns this
 */
proto.ondewo.s2t.S2tLlmPostProcessing.prototype.setS2tLlmPostProcessingEndingPrompt = function(value) {
  return jspb.Message.setField(this, 3, value);
};


/**
 * Clears the field making it undefined.
 * @return {!proto.ondewo.s2t.S2tLlmPostProcessing} returns this
 */
proto.ondewo.s2t.S2tLlmPostProcessing.prototype.clearS2tLlmPostProcessingEndingPrompt = function() {
  return jspb.Message.setField(this, 3, undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.S2tLlmPostProcessing.prototype.hasS2tLlmPostProcessingEndingPrompt = function() {
  return jspb.Message.getField(this, 3) != null;
};


/**
 * optional S2tLlmPostProcessingSubTaskOptions s2t_llm_post_processing_casing_options = 4;
 * @return {?proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions}
 */
proto.ondewo.s2t.S2tLlmPostProcessing.prototype.getS2tLlmPostProcessingCasingOptions = function() {
  return /** @type{?proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions} */ (
    jspb.Message.getWrapperField(this, proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions, 4));
};


/**
 * @param {?proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions|undefined} value
 * @return {!proto.ondewo.s2t.S2tLlmPostProcessing} returns this
*/
proto.ondewo.s2t.S2tLlmPostProcessing.prototype.setS2tLlmPostProcessingCasingOptions = function(value) {
  return jspb.Message.setWrapperField(this, 4, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.ondewo.s2t.S2tLlmPostProcessing} returns this
 */
proto.ondewo.s2t.S2tLlmPostProcessing.prototype.clearS2tLlmPostProcessingCasingOptions = function() {
  return this.setS2tLlmPostProcessingCasingOptions(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.S2tLlmPostProcessing.prototype.hasS2tLlmPostProcessingCasingOptions = function() {
  return jspb.Message.getField(this, 4) != null;
};


/**
 * optional S2tLlmPostProcessingSubTaskOptions s2t_llm_post_processing_punctuation_options = 5;
 * @return {?proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions}
 */
proto.ondewo.s2t.S2tLlmPostProcessing.prototype.getS2tLlmPostProcessingPunctuationOptions = function() {
  return /** @type{?proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions} */ (
    jspb.Message.getWrapperField(this, proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions, 5));
};


/**
 * @param {?proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions|undefined} value
 * @return {!proto.ondewo.s2t.S2tLlmPostProcessing} returns this
*/
proto.ondewo.s2t.S2tLlmPostProcessing.prototype.setS2tLlmPostProcessingPunctuationOptions = function(value) {
  return jspb.Message.setWrapperField(this, 5, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.ondewo.s2t.S2tLlmPostProcessing} returns this
 */
proto.ondewo.s2t.S2tLlmPostProcessing.prototype.clearS2tLlmPostProcessingPunctuationOptions = function() {
  return this.setS2tLlmPostProcessingPunctuationOptions(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.S2tLlmPostProcessing.prototype.hasS2tLlmPostProcessingPunctuationOptions = function() {
  return jspb.Message.getField(this, 5) != null;
};


/**
 * optional S2tLlmPostProcessingSubTaskOptions s2t_llm_post_processing_spelling_correction_options = 6;
 * @return {?proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions}
 */
proto.ondewo.s2t.S2tLlmPostProcessing.prototype.getS2tLlmPostProcessingSpellingCorrectionOptions = function() {
  return /** @type{?proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions} */ (
    jspb.Message.getWrapperField(this, proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions, 6));
};


/**
 * @param {?proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions|undefined} value
 * @return {!proto.ondewo.s2t.S2tLlmPostProcessing} returns this
*/
proto.ondewo.s2t.S2tLlmPostProcessing.prototype.setS2tLlmPostProcessingSpellingCorrectionOptions = function(value) {
  return jspb.Message.setWrapperField(this, 6, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.ondewo.s2t.S2tLlmPostProcessing} returns this
 */
proto.ondewo.s2t.S2tLlmPostProcessing.prototype.clearS2tLlmPostProcessingSpellingCorrectionOptions = function() {
  return this.setS2tLlmPostProcessingSpellingCorrectionOptions(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.S2tLlmPostProcessing.prototype.hasS2tLlmPostProcessingSpellingCorrectionOptions = function() {
  return jspb.Message.getField(this, 6) != null;
};


/**
 * optional S2tLlmPostProcessingSubTaskOptions s2t_llm_post_processing_semantic_correction_options = 7;
 * @return {?proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions}
 */
proto.ondewo.s2t.S2tLlmPostProcessing.prototype.getS2tLlmPostProcessingSemanticCorrectionOptions = function() {
  return /** @type{?proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions} */ (
    jspb.Message.getWrapperField(this, proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions, 7));
};


/**
 * @param {?proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions|undefined} value
 * @return {!proto.ondewo.s2t.S2tLlmPostProcessing} returns this
*/
proto.ondewo.s2t.S2tLlmPostProcessing.prototype.setS2tLlmPostProcessingSemanticCorrectionOptions = function(value) {
  return jspb.Message.setWrapperField(this, 7, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.ondewo.s2t.S2tLlmPostProcessing} returns this
 */
proto.ondewo.s2t.S2tLlmPostProcessing.prototype.clearS2tLlmPostProcessingSemanticCorrectionOptions = function() {
  return this.setS2tLlmPostProcessingSemanticCorrectionOptions(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.S2tLlmPostProcessing.prototype.hasS2tLlmPostProcessingSemanticCorrectionOptions = function() {
  return jspb.Message.getField(this, 7) != null;
};


/**
 * optional S2tLlmPostProcessingTranslationOptions s2t_llm_post_processing_translation_options = 8;
 * @return {?proto.ondewo.s2t.S2tLlmPostProcessingTranslationOptions}
 */
proto.ondewo.s2t.S2tLlmPostProcessing.prototype.getS2tLlmPostProcessingTranslationOptions = function() {
  return /** @type{?proto.ondewo.s2t.S2tLlmPostProcessingTranslationOptions} */ (
    jspb.Message.getWrapperField(this, proto.ondewo.s2t.S2tLlmPostProcessingTranslationOptions, 8));
};


/**
 * @param {?proto.ondewo.s2t.S2tLlmPostProcessingTranslationOptions|undefined} value
 * @return {!proto.ondewo.s2t.S2tLlmPostProcessing} returns this
*/
proto.ondewo.s2t.S2tLlmPostProcessing.prototype.setS2tLlmPostProcessingTranslationOptions = function(value) {
  return jspb.Message.setWrapperField(this, 8, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.ondewo.s2t.S2tLlmPostProcessing} returns this
 */
proto.ondewo.s2t.S2tLlmPostProcessing.prototype.clearS2tLlmPostProcessingTranslationOptions = function() {
  return this.setS2tLlmPostProcessingTranslationOptions(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.S2tLlmPostProcessing.prototype.hasS2tLlmPostProcessingTranslationOptions = function() {
  return jspb.Message.getField(this, 8) != null;
};


/**
 * optional S2tLlmPostProcessingInverseNormalizationOptions s2t_llm_post_processing_inverse_normalization_options = 9;
 * @return {?proto.ondewo.s2t.S2tLlmPostProcessingInverseNormalizationOptions}
 */
proto.ondewo.s2t.S2tLlmPostProcessing.prototype.getS2tLlmPostProcessingInverseNormalizationOptions = function() {
  return /** @type{?proto.ondewo.s2t.S2tLlmPostProcessingInverseNormalizationOptions} */ (
    jspb.Message.getWrapperField(this, proto.ondewo.s2t.S2tLlmPostProcessingInverseNormalizationOptions, 9));
};


/**
 * @param {?proto.ondewo.s2t.S2tLlmPostProcessingInverseNormalizationOptions|undefined} value
 * @return {!proto.ondewo.s2t.S2tLlmPostProcessing} returns this
*/
proto.ondewo.s2t.S2tLlmPostProcessing.prototype.setS2tLlmPostProcessingInverseNormalizationOptions = function(value) {
  return jspb.Message.setWrapperField(this, 9, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.ondewo.s2t.S2tLlmPostProcessing} returns this
 */
proto.ondewo.s2t.S2tLlmPostProcessing.prototype.clearS2tLlmPostProcessingInverseNormalizationOptions = function() {
  return this.setS2tLlmPostProcessingInverseNormalizationOptions(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.S2tLlmPostProcessing.prototype.hasS2tLlmPostProcessingInverseNormalizationOptions = function() {
  return jspb.Message.getField(this, 9) != null;
};


/**
 * optional S2tLlmPostProcessingNormalizationOptions s2t_llm_post_processing_normalization_options = 10;
 * @return {?proto.ondewo.s2t.S2tLlmPostProcessingNormalizationOptions}
 */
proto.ondewo.s2t.S2tLlmPostProcessing.prototype.getS2tLlmPostProcessingNormalizationOptions = function() {
  return /** @type{?proto.ondewo.s2t.S2tLlmPostProcessingNormalizationOptions} */ (
    jspb.Message.getWrapperField(this, proto.ondewo.s2t.S2tLlmPostProcessingNormalizationOptions, 10));
};


/**
 * @param {?proto.ondewo.s2t.S2tLlmPostProcessingNormalizationOptions|undefined} value
 * @return {!proto.ondewo.s2t.S2tLlmPostProcessing} returns this
*/
proto.ondewo.s2t.S2tLlmPostProcessing.prototype.setS2tLlmPostProcessingNormalizationOptions = function(value) {
  return jspb.Message.setWrapperField(this, 10, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.ondewo.s2t.S2tLlmPostProcessing} returns this
 */
proto.ondewo.s2t.S2tLlmPostProcessing.prototype.clearS2tLlmPostProcessingNormalizationOptions = function() {
  return this.setS2tLlmPostProcessingNormalizationOptions(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.S2tLlmPostProcessing.prototype.hasS2tLlmPostProcessingNormalizationOptions = function() {
  return jspb.Message.getField(this, 10) != null;
};


/**
 * optional S2tLlmPostProcessingSummarizationOptions s2t_llm_post_processing_summarization_options = 11;
 * @return {?proto.ondewo.s2t.S2tLlmPostProcessingSummarizationOptions}
 */
proto.ondewo.s2t.S2tLlmPostProcessing.prototype.getS2tLlmPostProcessingSummarizationOptions = function() {
  return /** @type{?proto.ondewo.s2t.S2tLlmPostProcessingSummarizationOptions} */ (
    jspb.Message.getWrapperField(this, proto.ondewo.s2t.S2tLlmPostProcessingSummarizationOptions, 11));
};


/**
 * @param {?proto.ondewo.s2t.S2tLlmPostProcessingSummarizationOptions|undefined} value
 * @return {!proto.ondewo.s2t.S2tLlmPostProcessing} returns this
*/
proto.ondewo.s2t.S2tLlmPostProcessing.prototype.setS2tLlmPostProcessingSummarizationOptions = function(value) {
  return jspb.Message.setWrapperField(this, 11, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.ondewo.s2t.S2tLlmPostProcessing} returns this
 */
proto.ondewo.s2t.S2tLlmPostProcessing.prototype.clearS2tLlmPostProcessingSummarizationOptions = function() {
  return this.setS2tLlmPostProcessingSummarizationOptions(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.S2tLlmPostProcessing.prototype.hasS2tLlmPostProcessingSummarizationOptions = function() {
  return jspb.Message.getField(this, 11) != null;
};


/**
 * optional S2tLlmPostProcessingSubTaskOptions s2t_llm_post_processing_user_prompt_options = 12;
 * @return {?proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions}
 */
proto.ondewo.s2t.S2tLlmPostProcessing.prototype.getS2tLlmPostProcessingUserPromptOptions = function() {
  return /** @type{?proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions} */ (
    jspb.Message.getWrapperField(this, proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions, 12));
};


/**
 * @param {?proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions|undefined} value
 * @return {!proto.ondewo.s2t.S2tLlmPostProcessing} returns this
*/
proto.ondewo.s2t.S2tLlmPostProcessing.prototype.setS2tLlmPostProcessingUserPromptOptions = function(value) {
  return jspb.Message.setWrapperField(this, 12, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.ondewo.s2t.S2tLlmPostProcessing} returns this
 */
proto.ondewo.s2t.S2tLlmPostProcessing.prototype.clearS2tLlmPostProcessingUserPromptOptions = function() {
  return this.setS2tLlmPostProcessingUserPromptOptions(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.S2tLlmPostProcessing.prototype.hasS2tLlmPostProcessingUserPromptOptions = function() {
  return jspb.Message.getField(this, 12) != null;
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.ondewo.s2t.S2tLlmPostProcessingTranslationOptions.prototype.toObject = function(opt_includeInstance) {
  return proto.ondewo.s2t.S2tLlmPostProcessingTranslationOptions.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.ondewo.s2t.S2tLlmPostProcessingTranslationOptions} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.S2tLlmPostProcessingTranslationOptions.toObject = function(includeInstance, msg) {
  var f, obj = {
active: (f = jspb.Message.getBooleanField(msg, 1)) == null ? undefined : f,
language: (f = jspb.Message.getField(msg, 2)) == null ? undefined : f,
prompt: (f = jspb.Message.getField(msg, 3)) == null ? undefined : f
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.ondewo.s2t.S2tLlmPostProcessingTranslationOptions}
 */
proto.ondewo.s2t.S2tLlmPostProcessingTranslationOptions.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.ondewo.s2t.S2tLlmPostProcessingTranslationOptions;
  return proto.ondewo.s2t.S2tLlmPostProcessingTranslationOptions.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.ondewo.s2t.S2tLlmPostProcessingTranslationOptions} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.ondewo.s2t.S2tLlmPostProcessingTranslationOptions}
 */
proto.ondewo.s2t.S2tLlmPostProcessingTranslationOptions.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {boolean} */ (reader.readBool());
      msg.setActive(value);
      break;
    case 2:
      var value = /** @type {string} */ (reader.readString());
      msg.setLanguage(value);
      break;
    case 3:
      var value = /** @type {string} */ (reader.readString());
      msg.setPrompt(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.ondewo.s2t.S2tLlmPostProcessingTranslationOptions.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.ondewo.s2t.S2tLlmPostProcessingTranslationOptions.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.ondewo.s2t.S2tLlmPostProcessingTranslationOptions} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.S2tLlmPostProcessingTranslationOptions.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = /** @type {boolean} */ (jspb.Message.getField(message, 1));
  if (f != null) {
    writer.writeBool(
      1,
      f
    );
  }
  f = /** @type {string} */ (jspb.Message.getField(message, 2));
  if (f != null) {
    writer.writeString(
      2,
      f
    );
  }
  f = /** @type {string} */ (jspb.Message.getField(message, 3));
  if (f != null) {
    writer.writeString(
      3,
      f
    );
  }
};


/**
 * optional bool active = 1;
 * @return {boolean}
 */
proto.ondewo.s2t.S2tLlmPostProcessingTranslationOptions.prototype.getActive = function() {
  return /** @type {boolean} */ (jspb.Message.getBooleanFieldWithDefault(this, 1, false));
};


/**
 * @param {boolean} value
 * @return {!proto.ondewo.s2t.S2tLlmPostProcessingTranslationOptions} returns this
 */
proto.ondewo.s2t.S2tLlmPostProcessingTranslationOptions.prototype.setActive = function(value) {
  return jspb.Message.setField(this, 1, value);
};


/**
 * Clears the field making it undefined.
 * @return {!proto.ondewo.s2t.S2tLlmPostProcessingTranslationOptions} returns this
 */
proto.ondewo.s2t.S2tLlmPostProcessingTranslationOptions.prototype.clearActive = function() {
  return jspb.Message.setField(this, 1, undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.S2tLlmPostProcessingTranslationOptions.prototype.hasActive = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional string language = 2;
 * @return {string}
 */
proto.ondewo.s2t.S2tLlmPostProcessingTranslationOptions.prototype.getLanguage = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 2, ""));
};


/**
 * @param {string} value
 * @return {!proto.ondewo.s2t.S2tLlmPostProcessingTranslationOptions} returns this
 */
proto.ondewo.s2t.S2tLlmPostProcessingTranslationOptions.prototype.setLanguage = function(value) {
  return jspb.Message.setField(this, 2, value);
};


/**
 * Clears the field making it undefined.
 * @return {!proto.ondewo.s2t.S2tLlmPostProcessingTranslationOptions} returns this
 */
proto.ondewo.s2t.S2tLlmPostProcessingTranslationOptions.prototype.clearLanguage = function() {
  return jspb.Message.setField(this, 2, undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.S2tLlmPostProcessingTranslationOptions.prototype.hasLanguage = function() {
  return jspb.Message.getField(this, 2) != null;
};


/**
 * optional string prompt = 3;
 * @return {string}
 */
proto.ondewo.s2t.S2tLlmPostProcessingTranslationOptions.prototype.getPrompt = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 3, ""));
};


/**
 * @param {string} value
 * @return {!proto.ondewo.s2t.S2tLlmPostProcessingTranslationOptions} returns this
 */
proto.ondewo.s2t.S2tLlmPostProcessingTranslationOptions.prototype.setPrompt = function(value) {
  return jspb.Message.setField(this, 3, value);
};


/**
 * Clears the field making it undefined.
 * @return {!proto.ondewo.s2t.S2tLlmPostProcessingTranslationOptions} returns this
 */
proto.ondewo.s2t.S2tLlmPostProcessingTranslationOptions.prototype.clearPrompt = function() {
  return jspb.Message.setField(this, 3, undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.S2tLlmPostProcessingTranslationOptions.prototype.hasPrompt = function() {
  return jspb.Message.getField(this, 3) != null;
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.ondewo.s2t.S2tLlmPostProcessingInverseNormalizationOptions.prototype.toObject = function(opt_includeInstance) {
  return proto.ondewo.s2t.S2tLlmPostProcessingInverseNormalizationOptions.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.ondewo.s2t.S2tLlmPostProcessingInverseNormalizationOptions} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.S2tLlmPostProcessingInverseNormalizationOptions.toObject = function(includeInstance, msg) {
  var f, obj = {
active: (f = jspb.Message.getBooleanField(msg, 1)) == null ? undefined : f,
email: (f = msg.getEmail()) && proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions.toObject(includeInstance, f),
phoneNumber: (f = msg.getPhoneNumber()) && proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions.toObject(includeInstance, f),
dateAndTime: (f = msg.getDateAndTime()) && proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions.toObject(includeInstance, f),
creditCardNumber: (f = msg.getCreditCardNumber()) && proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions.toObject(includeInstance, f),
socialSecurityNumber: (f = msg.getSocialSecurityNumber()) && proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions.toObject(includeInstance, f),
timeZone: (f = msg.getTimeZone()) && proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions.toObject(includeInstance, f)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.ondewo.s2t.S2tLlmPostProcessingInverseNormalizationOptions}
 */
proto.ondewo.s2t.S2tLlmPostProcessingInverseNormalizationOptions.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.ondewo.s2t.S2tLlmPostProcessingInverseNormalizationOptions;
  return proto.ondewo.s2t.S2tLlmPostProcessingInverseNormalizationOptions.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.ondewo.s2t.S2tLlmPostProcessingInverseNormalizationOptions} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.ondewo.s2t.S2tLlmPostProcessingInverseNormalizationOptions}
 */
proto.ondewo.s2t.S2tLlmPostProcessingInverseNormalizationOptions.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {boolean} */ (reader.readBool());
      msg.setActive(value);
      break;
    case 2:
      var value = new proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions;
      reader.readMessage(value,proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions.deserializeBinaryFromReader);
      msg.setEmail(value);
      break;
    case 3:
      var value = new proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions;
      reader.readMessage(value,proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions.deserializeBinaryFromReader);
      msg.setPhoneNumber(value);
      break;
    case 4:
      var value = new proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions;
      reader.readMessage(value,proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions.deserializeBinaryFromReader);
      msg.setDateAndTime(value);
      break;
    case 5:
      var value = new proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions;
      reader.readMessage(value,proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions.deserializeBinaryFromReader);
      msg.setCreditCardNumber(value);
      break;
    case 6:
      var value = new proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions;
      reader.readMessage(value,proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions.deserializeBinaryFromReader);
      msg.setSocialSecurityNumber(value);
      break;
    case 7:
      var value = new proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions;
      reader.readMessage(value,proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions.deserializeBinaryFromReader);
      msg.setTimeZone(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.ondewo.s2t.S2tLlmPostProcessingInverseNormalizationOptions.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.ondewo.s2t.S2tLlmPostProcessingInverseNormalizationOptions.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.ondewo.s2t.S2tLlmPostProcessingInverseNormalizationOptions} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.S2tLlmPostProcessingInverseNormalizationOptions.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = /** @type {boolean} */ (jspb.Message.getField(message, 1));
  if (f != null) {
    writer.writeBool(
      1,
      f
    );
  }
  f = message.getEmail();
  if (f != null) {
    writer.writeMessage(
      2,
      f,
      proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions.serializeBinaryToWriter
    );
  }
  f = message.getPhoneNumber();
  if (f != null) {
    writer.writeMessage(
      3,
      f,
      proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions.serializeBinaryToWriter
    );
  }
  f = message.getDateAndTime();
  if (f != null) {
    writer.writeMessage(
      4,
      f,
      proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions.serializeBinaryToWriter
    );
  }
  f = message.getCreditCardNumber();
  if (f != null) {
    writer.writeMessage(
      5,
      f,
      proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions.serializeBinaryToWriter
    );
  }
  f = message.getSocialSecurityNumber();
  if (f != null) {
    writer.writeMessage(
      6,
      f,
      proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions.serializeBinaryToWriter
    );
  }
  f = message.getTimeZone();
  if (f != null) {
    writer.writeMessage(
      7,
      f,
      proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions.serializeBinaryToWriter
    );
  }
};


/**
 * optional bool active = 1;
 * @return {boolean}
 */
proto.ondewo.s2t.S2tLlmPostProcessingInverseNormalizationOptions.prototype.getActive = function() {
  return /** @type {boolean} */ (jspb.Message.getBooleanFieldWithDefault(this, 1, false));
};


/**
 * @param {boolean} value
 * @return {!proto.ondewo.s2t.S2tLlmPostProcessingInverseNormalizationOptions} returns this
 */
proto.ondewo.s2t.S2tLlmPostProcessingInverseNormalizationOptions.prototype.setActive = function(value) {
  return jspb.Message.setField(this, 1, value);
};


/**
 * Clears the field making it undefined.
 * @return {!proto.ondewo.s2t.S2tLlmPostProcessingInverseNormalizationOptions} returns this
 */
proto.ondewo.s2t.S2tLlmPostProcessingInverseNormalizationOptions.prototype.clearActive = function() {
  return jspb.Message.setField(this, 1, undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.S2tLlmPostProcessingInverseNormalizationOptions.prototype.hasActive = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional S2tLlmPostProcessingSubTaskOptions email = 2;
 * @return {?proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions}
 */
proto.ondewo.s2t.S2tLlmPostProcessingInverseNormalizationOptions.prototype.getEmail = function() {
  return /** @type{?proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions} */ (
    jspb.Message.getWrapperField(this, proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions, 2));
};


/**
 * @param {?proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions|undefined} value
 * @return {!proto.ondewo.s2t.S2tLlmPostProcessingInverseNormalizationOptions} returns this
*/
proto.ondewo.s2t.S2tLlmPostProcessingInverseNormalizationOptions.prototype.setEmail = function(value) {
  return jspb.Message.setWrapperField(this, 2, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.ondewo.s2t.S2tLlmPostProcessingInverseNormalizationOptions} returns this
 */
proto.ondewo.s2t.S2tLlmPostProcessingInverseNormalizationOptions.prototype.clearEmail = function() {
  return this.setEmail(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.S2tLlmPostProcessingInverseNormalizationOptions.prototype.hasEmail = function() {
  return jspb.Message.getField(this, 2) != null;
};


/**
 * optional S2tLlmPostProcessingSubTaskOptions phone_number = 3;
 * @return {?proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions}
 */
proto.ondewo.s2t.S2tLlmPostProcessingInverseNormalizationOptions.prototype.getPhoneNumber = function() {
  return /** @type{?proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions} */ (
    jspb.Message.getWrapperField(this, proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions, 3));
};


/**
 * @param {?proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions|undefined} value
 * @return {!proto.ondewo.s2t.S2tLlmPostProcessingInverseNormalizationOptions} returns this
*/
proto.ondewo.s2t.S2tLlmPostProcessingInverseNormalizationOptions.prototype.setPhoneNumber = function(value) {
  return jspb.Message.setWrapperField(this, 3, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.ondewo.s2t.S2tLlmPostProcessingInverseNormalizationOptions} returns this
 */
proto.ondewo.s2t.S2tLlmPostProcessingInverseNormalizationOptions.prototype.clearPhoneNumber = function() {
  return this.setPhoneNumber(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.S2tLlmPostProcessingInverseNormalizationOptions.prototype.hasPhoneNumber = function() {
  return jspb.Message.getField(this, 3) != null;
};


/**
 * optional S2tLlmPostProcessingSubTaskOptions date_and_time = 4;
 * @return {?proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions}
 */
proto.ondewo.s2t.S2tLlmPostProcessingInverseNormalizationOptions.prototype.getDateAndTime = function() {
  return /** @type{?proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions} */ (
    jspb.Message.getWrapperField(this, proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions, 4));
};


/**
 * @param {?proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions|undefined} value
 * @return {!proto.ondewo.s2t.S2tLlmPostProcessingInverseNormalizationOptions} returns this
*/
proto.ondewo.s2t.S2tLlmPostProcessingInverseNormalizationOptions.prototype.setDateAndTime = function(value) {
  return jspb.Message.setWrapperField(this, 4, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.ondewo.s2t.S2tLlmPostProcessingInverseNormalizationOptions} returns this
 */
proto.ondewo.s2t.S2tLlmPostProcessingInverseNormalizationOptions.prototype.clearDateAndTime = function() {
  return this.setDateAndTime(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.S2tLlmPostProcessingInverseNormalizationOptions.prototype.hasDateAndTime = function() {
  return jspb.Message.getField(this, 4) != null;
};


/**
 * optional S2tLlmPostProcessingSubTaskOptions credit_card_number = 5;
 * @return {?proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions}
 */
proto.ondewo.s2t.S2tLlmPostProcessingInverseNormalizationOptions.prototype.getCreditCardNumber = function() {
  return /** @type{?proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions} */ (
    jspb.Message.getWrapperField(this, proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions, 5));
};


/**
 * @param {?proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions|undefined} value
 * @return {!proto.ondewo.s2t.S2tLlmPostProcessingInverseNormalizationOptions} returns this
*/
proto.ondewo.s2t.S2tLlmPostProcessingInverseNormalizationOptions.prototype.setCreditCardNumber = function(value) {
  return jspb.Message.setWrapperField(this, 5, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.ondewo.s2t.S2tLlmPostProcessingInverseNormalizationOptions} returns this
 */
proto.ondewo.s2t.S2tLlmPostProcessingInverseNormalizationOptions.prototype.clearCreditCardNumber = function() {
  return this.setCreditCardNumber(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.S2tLlmPostProcessingInverseNormalizationOptions.prototype.hasCreditCardNumber = function() {
  return jspb.Message.getField(this, 5) != null;
};


/**
 * optional S2tLlmPostProcessingSubTaskOptions social_security_number = 6;
 * @return {?proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions}
 */
proto.ondewo.s2t.S2tLlmPostProcessingInverseNormalizationOptions.prototype.getSocialSecurityNumber = function() {
  return /** @type{?proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions} */ (
    jspb.Message.getWrapperField(this, proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions, 6));
};


/**
 * @param {?proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions|undefined} value
 * @return {!proto.ondewo.s2t.S2tLlmPostProcessingInverseNormalizationOptions} returns this
*/
proto.ondewo.s2t.S2tLlmPostProcessingInverseNormalizationOptions.prototype.setSocialSecurityNumber = function(value) {
  return jspb.Message.setWrapperField(this, 6, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.ondewo.s2t.S2tLlmPostProcessingInverseNormalizationOptions} returns this
 */
proto.ondewo.s2t.S2tLlmPostProcessingInverseNormalizationOptions.prototype.clearSocialSecurityNumber = function() {
  return this.setSocialSecurityNumber(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.S2tLlmPostProcessingInverseNormalizationOptions.prototype.hasSocialSecurityNumber = function() {
  return jspb.Message.getField(this, 6) != null;
};


/**
 * optional S2tLlmPostProcessingSubTaskOptions time_zone = 7;
 * @return {?proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions}
 */
proto.ondewo.s2t.S2tLlmPostProcessingInverseNormalizationOptions.prototype.getTimeZone = function() {
  return /** @type{?proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions} */ (
    jspb.Message.getWrapperField(this, proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions, 7));
};


/**
 * @param {?proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions|undefined} value
 * @return {!proto.ondewo.s2t.S2tLlmPostProcessingInverseNormalizationOptions} returns this
*/
proto.ondewo.s2t.S2tLlmPostProcessingInverseNormalizationOptions.prototype.setTimeZone = function(value) {
  return jspb.Message.setWrapperField(this, 7, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.ondewo.s2t.S2tLlmPostProcessingInverseNormalizationOptions} returns this
 */
proto.ondewo.s2t.S2tLlmPostProcessingInverseNormalizationOptions.prototype.clearTimeZone = function() {
  return this.setTimeZone(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.S2tLlmPostProcessingInverseNormalizationOptions.prototype.hasTimeZone = function() {
  return jspb.Message.getField(this, 7) != null;
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.ondewo.s2t.S2tLlmPostProcessingNormalizationOptions.prototype.toObject = function(opt_includeInstance) {
  return proto.ondewo.s2t.S2tLlmPostProcessingNormalizationOptions.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.ondewo.s2t.S2tLlmPostProcessingNormalizationOptions} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.S2tLlmPostProcessingNormalizationOptions.toObject = function(includeInstance, msg) {
  var f, obj = {
active: (f = jspb.Message.getBooleanField(msg, 1)) == null ? undefined : f,
email: (f = msg.getEmail()) && proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions.toObject(includeInstance, f),
phoneNumber: (f = msg.getPhoneNumber()) && proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions.toObject(includeInstance, f),
dateAndTime: (f = msg.getDateAndTime()) && proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions.toObject(includeInstance, f),
creditCardNumber: (f = msg.getCreditCardNumber()) && proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions.toObject(includeInstance, f),
socialSecurityNumber: (f = msg.getSocialSecurityNumber()) && proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions.toObject(includeInstance, f),
timeZone: (f = msg.getTimeZone()) && proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions.toObject(includeInstance, f)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.ondewo.s2t.S2tLlmPostProcessingNormalizationOptions}
 */
proto.ondewo.s2t.S2tLlmPostProcessingNormalizationOptions.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.ondewo.s2t.S2tLlmPostProcessingNormalizationOptions;
  return proto.ondewo.s2t.S2tLlmPostProcessingNormalizationOptions.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.ondewo.s2t.S2tLlmPostProcessingNormalizationOptions} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.ondewo.s2t.S2tLlmPostProcessingNormalizationOptions}
 */
proto.ondewo.s2t.S2tLlmPostProcessingNormalizationOptions.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {boolean} */ (reader.readBool());
      msg.setActive(value);
      break;
    case 2:
      var value = new proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions;
      reader.readMessage(value,proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions.deserializeBinaryFromReader);
      msg.setEmail(value);
      break;
    case 3:
      var value = new proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions;
      reader.readMessage(value,proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions.deserializeBinaryFromReader);
      msg.setPhoneNumber(value);
      break;
    case 4:
      var value = new proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions;
      reader.readMessage(value,proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions.deserializeBinaryFromReader);
      msg.setDateAndTime(value);
      break;
    case 5:
      var value = new proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions;
      reader.readMessage(value,proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions.deserializeBinaryFromReader);
      msg.setCreditCardNumber(value);
      break;
    case 6:
      var value = new proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions;
      reader.readMessage(value,proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions.deserializeBinaryFromReader);
      msg.setSocialSecurityNumber(value);
      break;
    case 7:
      var value = new proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions;
      reader.readMessage(value,proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions.deserializeBinaryFromReader);
      msg.setTimeZone(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.ondewo.s2t.S2tLlmPostProcessingNormalizationOptions.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.ondewo.s2t.S2tLlmPostProcessingNormalizationOptions.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.ondewo.s2t.S2tLlmPostProcessingNormalizationOptions} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.S2tLlmPostProcessingNormalizationOptions.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = /** @type {boolean} */ (jspb.Message.getField(message, 1));
  if (f != null) {
    writer.writeBool(
      1,
      f
    );
  }
  f = message.getEmail();
  if (f != null) {
    writer.writeMessage(
      2,
      f,
      proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions.serializeBinaryToWriter
    );
  }
  f = message.getPhoneNumber();
  if (f != null) {
    writer.writeMessage(
      3,
      f,
      proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions.serializeBinaryToWriter
    );
  }
  f = message.getDateAndTime();
  if (f != null) {
    writer.writeMessage(
      4,
      f,
      proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions.serializeBinaryToWriter
    );
  }
  f = message.getCreditCardNumber();
  if (f != null) {
    writer.writeMessage(
      5,
      f,
      proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions.serializeBinaryToWriter
    );
  }
  f = message.getSocialSecurityNumber();
  if (f != null) {
    writer.writeMessage(
      6,
      f,
      proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions.serializeBinaryToWriter
    );
  }
  f = message.getTimeZone();
  if (f != null) {
    writer.writeMessage(
      7,
      f,
      proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions.serializeBinaryToWriter
    );
  }
};


/**
 * optional bool active = 1;
 * @return {boolean}
 */
proto.ondewo.s2t.S2tLlmPostProcessingNormalizationOptions.prototype.getActive = function() {
  return /** @type {boolean} */ (jspb.Message.getBooleanFieldWithDefault(this, 1, false));
};


/**
 * @param {boolean} value
 * @return {!proto.ondewo.s2t.S2tLlmPostProcessingNormalizationOptions} returns this
 */
proto.ondewo.s2t.S2tLlmPostProcessingNormalizationOptions.prototype.setActive = function(value) {
  return jspb.Message.setField(this, 1, value);
};


/**
 * Clears the field making it undefined.
 * @return {!proto.ondewo.s2t.S2tLlmPostProcessingNormalizationOptions} returns this
 */
proto.ondewo.s2t.S2tLlmPostProcessingNormalizationOptions.prototype.clearActive = function() {
  return jspb.Message.setField(this, 1, undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.S2tLlmPostProcessingNormalizationOptions.prototype.hasActive = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional S2tLlmPostProcessingSubTaskOptions email = 2;
 * @return {?proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions}
 */
proto.ondewo.s2t.S2tLlmPostProcessingNormalizationOptions.prototype.getEmail = function() {
  return /** @type{?proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions} */ (
    jspb.Message.getWrapperField(this, proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions, 2));
};


/**
 * @param {?proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions|undefined} value
 * @return {!proto.ondewo.s2t.S2tLlmPostProcessingNormalizationOptions} returns this
*/
proto.ondewo.s2t.S2tLlmPostProcessingNormalizationOptions.prototype.setEmail = function(value) {
  return jspb.Message.setWrapperField(this, 2, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.ondewo.s2t.S2tLlmPostProcessingNormalizationOptions} returns this
 */
proto.ondewo.s2t.S2tLlmPostProcessingNormalizationOptions.prototype.clearEmail = function() {
  return this.setEmail(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.S2tLlmPostProcessingNormalizationOptions.prototype.hasEmail = function() {
  return jspb.Message.getField(this, 2) != null;
};


/**
 * optional S2tLlmPostProcessingSubTaskOptions phone_number = 3;
 * @return {?proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions}
 */
proto.ondewo.s2t.S2tLlmPostProcessingNormalizationOptions.prototype.getPhoneNumber = function() {
  return /** @type{?proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions} */ (
    jspb.Message.getWrapperField(this, proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions, 3));
};


/**
 * @param {?proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions|undefined} value
 * @return {!proto.ondewo.s2t.S2tLlmPostProcessingNormalizationOptions} returns this
*/
proto.ondewo.s2t.S2tLlmPostProcessingNormalizationOptions.prototype.setPhoneNumber = function(value) {
  return jspb.Message.setWrapperField(this, 3, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.ondewo.s2t.S2tLlmPostProcessingNormalizationOptions} returns this
 */
proto.ondewo.s2t.S2tLlmPostProcessingNormalizationOptions.prototype.clearPhoneNumber = function() {
  return this.setPhoneNumber(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.S2tLlmPostProcessingNormalizationOptions.prototype.hasPhoneNumber = function() {
  return jspb.Message.getField(this, 3) != null;
};


/**
 * optional S2tLlmPostProcessingSubTaskOptions date_and_time = 4;
 * @return {?proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions}
 */
proto.ondewo.s2t.S2tLlmPostProcessingNormalizationOptions.prototype.getDateAndTime = function() {
  return /** @type{?proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions} */ (
    jspb.Message.getWrapperField(this, proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions, 4));
};


/**
 * @param {?proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions|undefined} value
 * @return {!proto.ondewo.s2t.S2tLlmPostProcessingNormalizationOptions} returns this
*/
proto.ondewo.s2t.S2tLlmPostProcessingNormalizationOptions.prototype.setDateAndTime = function(value) {
  return jspb.Message.setWrapperField(this, 4, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.ondewo.s2t.S2tLlmPostProcessingNormalizationOptions} returns this
 */
proto.ondewo.s2t.S2tLlmPostProcessingNormalizationOptions.prototype.clearDateAndTime = function() {
  return this.setDateAndTime(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.S2tLlmPostProcessingNormalizationOptions.prototype.hasDateAndTime = function() {
  return jspb.Message.getField(this, 4) != null;
};


/**
 * optional S2tLlmPostProcessingSubTaskOptions credit_card_number = 5;
 * @return {?proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions}
 */
proto.ondewo.s2t.S2tLlmPostProcessingNormalizationOptions.prototype.getCreditCardNumber = function() {
  return /** @type{?proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions} */ (
    jspb.Message.getWrapperField(this, proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions, 5));
};


/**
 * @param {?proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions|undefined} value
 * @return {!proto.ondewo.s2t.S2tLlmPostProcessingNormalizationOptions} returns this
*/
proto.ondewo.s2t.S2tLlmPostProcessingNormalizationOptions.prototype.setCreditCardNumber = function(value) {
  return jspb.Message.setWrapperField(this, 5, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.ondewo.s2t.S2tLlmPostProcessingNormalizationOptions} returns this
 */
proto.ondewo.s2t.S2tLlmPostProcessingNormalizationOptions.prototype.clearCreditCardNumber = function() {
  return this.setCreditCardNumber(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.S2tLlmPostProcessingNormalizationOptions.prototype.hasCreditCardNumber = function() {
  return jspb.Message.getField(this, 5) != null;
};


/**
 * optional S2tLlmPostProcessingSubTaskOptions social_security_number = 6;
 * @return {?proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions}
 */
proto.ondewo.s2t.S2tLlmPostProcessingNormalizationOptions.prototype.getSocialSecurityNumber = function() {
  return /** @type{?proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions} */ (
    jspb.Message.getWrapperField(this, proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions, 6));
};


/**
 * @param {?proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions|undefined} value
 * @return {!proto.ondewo.s2t.S2tLlmPostProcessingNormalizationOptions} returns this
*/
proto.ondewo.s2t.S2tLlmPostProcessingNormalizationOptions.prototype.setSocialSecurityNumber = function(value) {
  return jspb.Message.setWrapperField(this, 6, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.ondewo.s2t.S2tLlmPostProcessingNormalizationOptions} returns this
 */
proto.ondewo.s2t.S2tLlmPostProcessingNormalizationOptions.prototype.clearSocialSecurityNumber = function() {
  return this.setSocialSecurityNumber(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.S2tLlmPostProcessingNormalizationOptions.prototype.hasSocialSecurityNumber = function() {
  return jspb.Message.getField(this, 6) != null;
};


/**
 * optional S2tLlmPostProcessingSubTaskOptions time_zone = 7;
 * @return {?proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions}
 */
proto.ondewo.s2t.S2tLlmPostProcessingNormalizationOptions.prototype.getTimeZone = function() {
  return /** @type{?proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions} */ (
    jspb.Message.getWrapperField(this, proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions, 7));
};


/**
 * @param {?proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions|undefined} value
 * @return {!proto.ondewo.s2t.S2tLlmPostProcessingNormalizationOptions} returns this
*/
proto.ondewo.s2t.S2tLlmPostProcessingNormalizationOptions.prototype.setTimeZone = function(value) {
  return jspb.Message.setWrapperField(this, 7, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.ondewo.s2t.S2tLlmPostProcessingNormalizationOptions} returns this
 */
proto.ondewo.s2t.S2tLlmPostProcessingNormalizationOptions.prototype.clearTimeZone = function() {
  return this.setTimeZone(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.S2tLlmPostProcessingNormalizationOptions.prototype.hasTimeZone = function() {
  return jspb.Message.getField(this, 7) != null;
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.ondewo.s2t.S2tLlmPostProcessingSummarizationOptions.prototype.toObject = function(opt_includeInstance) {
  return proto.ondewo.s2t.S2tLlmPostProcessingSummarizationOptions.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.ondewo.s2t.S2tLlmPostProcessingSummarizationOptions} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.S2tLlmPostProcessingSummarizationOptions.toObject = function(includeInstance, msg) {
  var f, obj = {
active: (f = jspb.Message.getBooleanField(msg, 1)) == null ? undefined : f,
prompt: (f = jspb.Message.getField(msg, 2)) == null ? undefined : f,
minChars: (f = jspb.Message.getField(msg, 3)) == null ? undefined : f,
maxChars: (f = jspb.Message.getField(msg, 4)) == null ? undefined : f
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.ondewo.s2t.S2tLlmPostProcessingSummarizationOptions}
 */
proto.ondewo.s2t.S2tLlmPostProcessingSummarizationOptions.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.ondewo.s2t.S2tLlmPostProcessingSummarizationOptions;
  return proto.ondewo.s2t.S2tLlmPostProcessingSummarizationOptions.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.ondewo.s2t.S2tLlmPostProcessingSummarizationOptions} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.ondewo.s2t.S2tLlmPostProcessingSummarizationOptions}
 */
proto.ondewo.s2t.S2tLlmPostProcessingSummarizationOptions.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {boolean} */ (reader.readBool());
      msg.setActive(value);
      break;
    case 2:
      var value = /** @type {string} */ (reader.readString());
      msg.setPrompt(value);
      break;
    case 3:
      var value = /** @type {number} */ (reader.readInt32());
      msg.setMinChars(value);
      break;
    case 4:
      var value = /** @type {number} */ (reader.readInt32());
      msg.setMaxChars(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.ondewo.s2t.S2tLlmPostProcessingSummarizationOptions.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.ondewo.s2t.S2tLlmPostProcessingSummarizationOptions.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.ondewo.s2t.S2tLlmPostProcessingSummarizationOptions} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.S2tLlmPostProcessingSummarizationOptions.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = /** @type {boolean} */ (jspb.Message.getField(message, 1));
  if (f != null) {
    writer.writeBool(
      1,
      f
    );
  }
  f = /** @type {string} */ (jspb.Message.getField(message, 2));
  if (f != null) {
    writer.writeString(
      2,
      f
    );
  }
  f = /** @type {number} */ (jspb.Message.getField(message, 3));
  if (f != null) {
    writer.writeInt32(
      3,
      f
    );
  }
  f = /** @type {number} */ (jspb.Message.getField(message, 4));
  if (f != null) {
    writer.writeInt32(
      4,
      f
    );
  }
};


/**
 * optional bool active = 1;
 * @return {boolean}
 */
proto.ondewo.s2t.S2tLlmPostProcessingSummarizationOptions.prototype.getActive = function() {
  return /** @type {boolean} */ (jspb.Message.getBooleanFieldWithDefault(this, 1, false));
};


/**
 * @param {boolean} value
 * @return {!proto.ondewo.s2t.S2tLlmPostProcessingSummarizationOptions} returns this
 */
proto.ondewo.s2t.S2tLlmPostProcessingSummarizationOptions.prototype.setActive = function(value) {
  return jspb.Message.setField(this, 1, value);
};


/**
 * Clears the field making it undefined.
 * @return {!proto.ondewo.s2t.S2tLlmPostProcessingSummarizationOptions} returns this
 */
proto.ondewo.s2t.S2tLlmPostProcessingSummarizationOptions.prototype.clearActive = function() {
  return jspb.Message.setField(this, 1, undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.S2tLlmPostProcessingSummarizationOptions.prototype.hasActive = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional string prompt = 2;
 * @return {string}
 */
proto.ondewo.s2t.S2tLlmPostProcessingSummarizationOptions.prototype.getPrompt = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 2, ""));
};


/**
 * @param {string} value
 * @return {!proto.ondewo.s2t.S2tLlmPostProcessingSummarizationOptions} returns this
 */
proto.ondewo.s2t.S2tLlmPostProcessingSummarizationOptions.prototype.setPrompt = function(value) {
  return jspb.Message.setField(this, 2, value);
};


/**
 * Clears the field making it undefined.
 * @return {!proto.ondewo.s2t.S2tLlmPostProcessingSummarizationOptions} returns this
 */
proto.ondewo.s2t.S2tLlmPostProcessingSummarizationOptions.prototype.clearPrompt = function() {
  return jspb.Message.setField(this, 2, undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.S2tLlmPostProcessingSummarizationOptions.prototype.hasPrompt = function() {
  return jspb.Message.getField(this, 2) != null;
};


/**
 * optional int32 min_chars = 3;
 * @return {number}
 */
proto.ondewo.s2t.S2tLlmPostProcessingSummarizationOptions.prototype.getMinChars = function() {
  return /** @type {number} */ (jspb.Message.getFieldWithDefault(this, 3, 0));
};


/**
 * @param {number} value
 * @return {!proto.ondewo.s2t.S2tLlmPostProcessingSummarizationOptions} returns this
 */
proto.ondewo.s2t.S2tLlmPostProcessingSummarizationOptions.prototype.setMinChars = function(value) {
  return jspb.Message.setField(this, 3, value);
};


/**
 * Clears the field making it undefined.
 * @return {!proto.ondewo.s2t.S2tLlmPostProcessingSummarizationOptions} returns this
 */
proto.ondewo.s2t.S2tLlmPostProcessingSummarizationOptions.prototype.clearMinChars = function() {
  return jspb.Message.setField(this, 3, undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.S2tLlmPostProcessingSummarizationOptions.prototype.hasMinChars = function() {
  return jspb.Message.getField(this, 3) != null;
};


/**
 * optional int32 max_chars = 4;
 * @return {number}
 */
proto.ondewo.s2t.S2tLlmPostProcessingSummarizationOptions.prototype.getMaxChars = function() {
  return /** @type {number} */ (jspb.Message.getFieldWithDefault(this, 4, 0));
};


/**
 * @param {number} value
 * @return {!proto.ondewo.s2t.S2tLlmPostProcessingSummarizationOptions} returns this
 */
proto.ondewo.s2t.S2tLlmPostProcessingSummarizationOptions.prototype.setMaxChars = function(value) {
  return jspb.Message.setField(this, 4, value);
};


/**
 * Clears the field making it undefined.
 * @return {!proto.ondewo.s2t.S2tLlmPostProcessingSummarizationOptions} returns this
 */
proto.ondewo.s2t.S2tLlmPostProcessingSummarizationOptions.prototype.clearMaxChars = function() {
  return jspb.Message.setField(this, 4, undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.S2tLlmPostProcessingSummarizationOptions.prototype.hasMaxChars = function() {
  return jspb.Message.getField(this, 4) != null;
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions.prototype.toObject = function(opt_includeInstance) {
  return proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions.toObject = function(includeInstance, msg) {
  var f, obj = {
active: (f = jspb.Message.getBooleanField(msg, 1)) == null ? undefined : f,
prompt: (f = jspb.Message.getField(msg, 2)) == null ? undefined : f
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions}
 */
proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions;
  return proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions}
 */
proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {boolean} */ (reader.readBool());
      msg.setActive(value);
      break;
    case 2:
      var value = /** @type {string} */ (reader.readString());
      msg.setPrompt(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = /** @type {boolean} */ (jspb.Message.getField(message, 1));
  if (f != null) {
    writer.writeBool(
      1,
      f
    );
  }
  f = /** @type {string} */ (jspb.Message.getField(message, 2));
  if (f != null) {
    writer.writeString(
      2,
      f
    );
  }
};


/**
 * optional bool active = 1;
 * @return {boolean}
 */
proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions.prototype.getActive = function() {
  return /** @type {boolean} */ (jspb.Message.getBooleanFieldWithDefault(this, 1, false));
};


/**
 * @param {boolean} value
 * @return {!proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions} returns this
 */
proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions.prototype.setActive = function(value) {
  return jspb.Message.setField(this, 1, value);
};


/**
 * Clears the field making it undefined.
 * @return {!proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions} returns this
 */
proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions.prototype.clearActive = function() {
  return jspb.Message.setField(this, 1, undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions.prototype.hasActive = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional string prompt = 2;
 * @return {string}
 */
proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions.prototype.getPrompt = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 2, ""));
};


/**
 * @param {string} value
 * @return {!proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions} returns this
 */
proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions.prototype.setPrompt = function(value) {
  return jspb.Message.setField(this, 2, value);
};


/**
 * Clears the field making it undefined.
 * @return {!proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions} returns this
 */
proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions.prototype.clearPrompt = function() {
  return jspb.Message.setField(this, 2, undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.ondewo.s2t.S2tLlmPostProcessingSubTaskOptions.prototype.hasPrompt = function() {
  return jspb.Message.getField(this, 2) != null;
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.ondewo.s2t.Logging.prototype.toObject = function(opt_includeInstance) {
  return proto.ondewo.s2t.Logging.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.ondewo.s2t.Logging} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.Logging.toObject = function(includeInstance, msg) {
  var f, obj = {
type: jspb.Message.getFieldWithDefault(msg, 1, ""),
path: jspb.Message.getFieldWithDefault(msg, 2, "")
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.ondewo.s2t.Logging}
 */
proto.ondewo.s2t.Logging.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.ondewo.s2t.Logging;
  return proto.ondewo.s2t.Logging.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.ondewo.s2t.Logging} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.ondewo.s2t.Logging}
 */
proto.ondewo.s2t.Logging.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {string} */ (reader.readString());
      msg.setType(value);
      break;
    case 2:
      var value = /** @type {string} */ (reader.readString());
      msg.setPath(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.ondewo.s2t.Logging.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.ondewo.s2t.Logging.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.ondewo.s2t.Logging} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.Logging.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getType();
  if (f.length > 0) {
    writer.writeString(
      1,
      f
    );
  }
  f = message.getPath();
  if (f.length > 0) {
    writer.writeString(
      2,
      f
    );
  }
};


/**
 * optional string type = 1;
 * @return {string}
 */
proto.ondewo.s2t.Logging.prototype.getType = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 1, ""));
};


/**
 * @param {string} value
 * @return {!proto.ondewo.s2t.Logging} returns this
 */
proto.ondewo.s2t.Logging.prototype.setType = function(value) {
  return jspb.Message.setProto3StringField(this, 1, value);
};


/**
 * optional string path = 2;
 * @return {string}
 */
proto.ondewo.s2t.Logging.prototype.getPath = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 2, ""));
};


/**
 * @param {string} value
 * @return {!proto.ondewo.s2t.Logging} returns this
 */
proto.ondewo.s2t.Logging.prototype.setPath = function(value) {
  return jspb.Message.setProto3StringField(this, 2, value);
};



/**
 * List of repeated fields within this message type.
 * @private {!Array<number>}
 * @const
 */
proto.ondewo.s2t.ListS2tLanguageModelsRequest.repeatedFields_ = [1];



if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.ondewo.s2t.ListS2tLanguageModelsRequest.prototype.toObject = function(opt_includeInstance) {
  return proto.ondewo.s2t.ListS2tLanguageModelsRequest.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.ondewo.s2t.ListS2tLanguageModelsRequest} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.ListS2tLanguageModelsRequest.toObject = function(includeInstance, msg) {
  var f, obj = {
idsList: (f = jspb.Message.getRepeatedField(msg, 1)) == null ? undefined : f
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.ondewo.s2t.ListS2tLanguageModelsRequest}
 */
proto.ondewo.s2t.ListS2tLanguageModelsRequest.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.ondewo.s2t.ListS2tLanguageModelsRequest;
  return proto.ondewo.s2t.ListS2tLanguageModelsRequest.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.ondewo.s2t.ListS2tLanguageModelsRequest} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.ondewo.s2t.ListS2tLanguageModelsRequest}
 */
proto.ondewo.s2t.ListS2tLanguageModelsRequest.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {string} */ (reader.readString());
      msg.addIds(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.ondewo.s2t.ListS2tLanguageModelsRequest.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.ondewo.s2t.ListS2tLanguageModelsRequest.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.ondewo.s2t.ListS2tLanguageModelsRequest} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.ListS2tLanguageModelsRequest.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getIdsList();
  if (f.length > 0) {
    writer.writeRepeatedString(
      1,
      f
    );
  }
};


/**
 * repeated string ids = 1;
 * @return {!Array<string>}
 */
proto.ondewo.s2t.ListS2tLanguageModelsRequest.prototype.getIdsList = function() {
  return /** @type {!Array<string>} */ (jspb.Message.getRepeatedField(this, 1));
};


/**
 * @param {!Array<string>} value
 * @return {!proto.ondewo.s2t.ListS2tLanguageModelsRequest} returns this
 */
proto.ondewo.s2t.ListS2tLanguageModelsRequest.prototype.setIdsList = function(value) {
  return jspb.Message.setField(this, 1, value || []);
};


/**
 * @param {string} value
 * @param {number=} opt_index
 * @return {!proto.ondewo.s2t.ListS2tLanguageModelsRequest} returns this
 */
proto.ondewo.s2t.ListS2tLanguageModelsRequest.prototype.addIds = function(value, opt_index) {
  return jspb.Message.addToRepeatedField(this, 1, value, opt_index);
};


/**
 * Clears the list making it empty but non-null.
 * @return {!proto.ondewo.s2t.ListS2tLanguageModelsRequest} returns this
 */
proto.ondewo.s2t.ListS2tLanguageModelsRequest.prototype.clearIdsList = function() {
  return this.setIdsList([]);
};



/**
 * List of repeated fields within this message type.
 * @private {!Array<number>}
 * @const
 */
proto.ondewo.s2t.LanguageModelPipelineId.repeatedFields_ = [2];



if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.ondewo.s2t.LanguageModelPipelineId.prototype.toObject = function(opt_includeInstance) {
  return proto.ondewo.s2t.LanguageModelPipelineId.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.ondewo.s2t.LanguageModelPipelineId} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.LanguageModelPipelineId.toObject = function(includeInstance, msg) {
  var f, obj = {
pipelineId: jspb.Message.getFieldWithDefault(msg, 1, ""),
modelNamesList: (f = jspb.Message.getRepeatedField(msg, 2)) == null ? undefined : f
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.ondewo.s2t.LanguageModelPipelineId}
 */
proto.ondewo.s2t.LanguageModelPipelineId.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.ondewo.s2t.LanguageModelPipelineId;
  return proto.ondewo.s2t.LanguageModelPipelineId.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.ondewo.s2t.LanguageModelPipelineId} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.ondewo.s2t.LanguageModelPipelineId}
 */
proto.ondewo.s2t.LanguageModelPipelineId.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {string} */ (reader.readString());
      msg.setPipelineId(value);
      break;
    case 2:
      var value = /** @type {string} */ (reader.readString());
      msg.addModelNames(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.ondewo.s2t.LanguageModelPipelineId.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.ondewo.s2t.LanguageModelPipelineId.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.ondewo.s2t.LanguageModelPipelineId} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.LanguageModelPipelineId.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getPipelineId();
  if (f.length > 0) {
    writer.writeString(
      1,
      f
    );
  }
  f = message.getModelNamesList();
  if (f.length > 0) {
    writer.writeRepeatedString(
      2,
      f
    );
  }
};


/**
 * optional string pipeline_id = 1;
 * @return {string}
 */
proto.ondewo.s2t.LanguageModelPipelineId.prototype.getPipelineId = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 1, ""));
};


/**
 * @param {string} value
 * @return {!proto.ondewo.s2t.LanguageModelPipelineId} returns this
 */
proto.ondewo.s2t.LanguageModelPipelineId.prototype.setPipelineId = function(value) {
  return jspb.Message.setProto3StringField(this, 1, value);
};


/**
 * repeated string model_names = 2;
 * @return {!Array<string>}
 */
proto.ondewo.s2t.LanguageModelPipelineId.prototype.getModelNamesList = function() {
  return /** @type {!Array<string>} */ (jspb.Message.getRepeatedField(this, 2));
};


/**
 * @param {!Array<string>} value
 * @return {!proto.ondewo.s2t.LanguageModelPipelineId} returns this
 */
proto.ondewo.s2t.LanguageModelPipelineId.prototype.setModelNamesList = function(value) {
  return jspb.Message.setField(this, 2, value || []);
};


/**
 * @param {string} value
 * @param {number=} opt_index
 * @return {!proto.ondewo.s2t.LanguageModelPipelineId} returns this
 */
proto.ondewo.s2t.LanguageModelPipelineId.prototype.addModelNames = function(value, opt_index) {
  return jspb.Message.addToRepeatedField(this, 2, value, opt_index);
};


/**
 * Clears the list making it empty but non-null.
 * @return {!proto.ondewo.s2t.LanguageModelPipelineId} returns this
 */
proto.ondewo.s2t.LanguageModelPipelineId.prototype.clearModelNamesList = function() {
  return this.setModelNamesList([]);
};



/**
 * List of repeated fields within this message type.
 * @private {!Array<number>}
 * @const
 */
proto.ondewo.s2t.ListS2tLanguageModelsResponse.repeatedFields_ = [1];



if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.ondewo.s2t.ListS2tLanguageModelsResponse.prototype.toObject = function(opt_includeInstance) {
  return proto.ondewo.s2t.ListS2tLanguageModelsResponse.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.ondewo.s2t.ListS2tLanguageModelsResponse} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.ListS2tLanguageModelsResponse.toObject = function(includeInstance, msg) {
  var f, obj = {
lmPipelineIdsList: jspb.Message.toObjectList(msg.getLmPipelineIdsList(),
    proto.ondewo.s2t.LanguageModelPipelineId.toObject, includeInstance)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.ondewo.s2t.ListS2tLanguageModelsResponse}
 */
proto.ondewo.s2t.ListS2tLanguageModelsResponse.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.ondewo.s2t.ListS2tLanguageModelsResponse;
  return proto.ondewo.s2t.ListS2tLanguageModelsResponse.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.ondewo.s2t.ListS2tLanguageModelsResponse} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.ondewo.s2t.ListS2tLanguageModelsResponse}
 */
proto.ondewo.s2t.ListS2tLanguageModelsResponse.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new proto.ondewo.s2t.LanguageModelPipelineId;
      reader.readMessage(value,proto.ondewo.s2t.LanguageModelPipelineId.deserializeBinaryFromReader);
      msg.addLmPipelineIds(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.ondewo.s2t.ListS2tLanguageModelsResponse.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.ondewo.s2t.ListS2tLanguageModelsResponse.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.ondewo.s2t.ListS2tLanguageModelsResponse} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.ListS2tLanguageModelsResponse.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getLmPipelineIdsList();
  if (f.length > 0) {
    writer.writeRepeatedMessage(
      1,
      f,
      proto.ondewo.s2t.LanguageModelPipelineId.serializeBinaryToWriter
    );
  }
};


/**
 * repeated LanguageModelPipelineId lm_pipeline_ids = 1;
 * @return {!Array<!proto.ondewo.s2t.LanguageModelPipelineId>}
 */
proto.ondewo.s2t.ListS2tLanguageModelsResponse.prototype.getLmPipelineIdsList = function() {
  return /** @type{!Array<!proto.ondewo.s2t.LanguageModelPipelineId>} */ (
    jspb.Message.getRepeatedWrapperField(this, proto.ondewo.s2t.LanguageModelPipelineId, 1));
};


/**
 * @param {!Array<!proto.ondewo.s2t.LanguageModelPipelineId>} value
 * @return {!proto.ondewo.s2t.ListS2tLanguageModelsResponse} returns this
*/
proto.ondewo.s2t.ListS2tLanguageModelsResponse.prototype.setLmPipelineIdsList = function(value) {
  return jspb.Message.setRepeatedWrapperField(this, 1, value);
};


/**
 * @param {!proto.ondewo.s2t.LanguageModelPipelineId=} opt_value
 * @param {number=} opt_index
 * @return {!proto.ondewo.s2t.LanguageModelPipelineId}
 */
proto.ondewo.s2t.ListS2tLanguageModelsResponse.prototype.addLmPipelineIds = function(opt_value, opt_index) {
  return jspb.Message.addToRepeatedWrapperField(this, 1, opt_value, proto.ondewo.s2t.LanguageModelPipelineId, opt_index);
};


/**
 * Clears the list making it empty but non-null.
 * @return {!proto.ondewo.s2t.ListS2tLanguageModelsResponse} returns this
 */
proto.ondewo.s2t.ListS2tLanguageModelsResponse.prototype.clearLmPipelineIdsList = function() {
  return this.setLmPipelineIdsList([]);
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.ondewo.s2t.CreateUserLanguageModelRequest.prototype.toObject = function(opt_includeInstance) {
  return proto.ondewo.s2t.CreateUserLanguageModelRequest.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.ondewo.s2t.CreateUserLanguageModelRequest} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.CreateUserLanguageModelRequest.toObject = function(includeInstance, msg) {
  var f, obj = {
languageModelName: jspb.Message.getFieldWithDefault(msg, 1, "")
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.ondewo.s2t.CreateUserLanguageModelRequest}
 */
proto.ondewo.s2t.CreateUserLanguageModelRequest.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.ondewo.s2t.CreateUserLanguageModelRequest;
  return proto.ondewo.s2t.CreateUserLanguageModelRequest.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.ondewo.s2t.CreateUserLanguageModelRequest} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.ondewo.s2t.CreateUserLanguageModelRequest}
 */
proto.ondewo.s2t.CreateUserLanguageModelRequest.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {string} */ (reader.readString());
      msg.setLanguageModelName(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.ondewo.s2t.CreateUserLanguageModelRequest.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.ondewo.s2t.CreateUserLanguageModelRequest.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.ondewo.s2t.CreateUserLanguageModelRequest} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.CreateUserLanguageModelRequest.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getLanguageModelName();
  if (f.length > 0) {
    writer.writeString(
      1,
      f
    );
  }
};


/**
 * optional string language_model_name = 1;
 * @return {string}
 */
proto.ondewo.s2t.CreateUserLanguageModelRequest.prototype.getLanguageModelName = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 1, ""));
};


/**
 * @param {string} value
 * @return {!proto.ondewo.s2t.CreateUserLanguageModelRequest} returns this
 */
proto.ondewo.s2t.CreateUserLanguageModelRequest.prototype.setLanguageModelName = function(value) {
  return jspb.Message.setProto3StringField(this, 1, value);
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.ondewo.s2t.DeleteUserLanguageModelRequest.prototype.toObject = function(opt_includeInstance) {
  return proto.ondewo.s2t.DeleteUserLanguageModelRequest.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.ondewo.s2t.DeleteUserLanguageModelRequest} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.DeleteUserLanguageModelRequest.toObject = function(includeInstance, msg) {
  var f, obj = {
languageModelName: jspb.Message.getFieldWithDefault(msg, 1, "")
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.ondewo.s2t.DeleteUserLanguageModelRequest}
 */
proto.ondewo.s2t.DeleteUserLanguageModelRequest.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.ondewo.s2t.DeleteUserLanguageModelRequest;
  return proto.ondewo.s2t.DeleteUserLanguageModelRequest.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.ondewo.s2t.DeleteUserLanguageModelRequest} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.ondewo.s2t.DeleteUserLanguageModelRequest}
 */
proto.ondewo.s2t.DeleteUserLanguageModelRequest.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {string} */ (reader.readString());
      msg.setLanguageModelName(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.ondewo.s2t.DeleteUserLanguageModelRequest.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.ondewo.s2t.DeleteUserLanguageModelRequest.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.ondewo.s2t.DeleteUserLanguageModelRequest} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.DeleteUserLanguageModelRequest.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getLanguageModelName();
  if (f.length > 0) {
    writer.writeString(
      1,
      f
    );
  }
};


/**
 * optional string language_model_name = 1;
 * @return {string}
 */
proto.ondewo.s2t.DeleteUserLanguageModelRequest.prototype.getLanguageModelName = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 1, ""));
};


/**
 * @param {string} value
 * @return {!proto.ondewo.s2t.DeleteUserLanguageModelRequest} returns this
 */
proto.ondewo.s2t.DeleteUserLanguageModelRequest.prototype.setLanguageModelName = function(value) {
  return jspb.Message.setProto3StringField(this, 1, value);
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.ondewo.s2t.AddDataToUserLanguageModelRequest.prototype.toObject = function(opt_includeInstance) {
  return proto.ondewo.s2t.AddDataToUserLanguageModelRequest.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.ondewo.s2t.AddDataToUserLanguageModelRequest} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.AddDataToUserLanguageModelRequest.toObject = function(includeInstance, msg) {
  var f, obj = {
languageModelName: jspb.Message.getFieldWithDefault(msg, 1, ""),
zippedData: msg.getZippedData_asB64()
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.ondewo.s2t.AddDataToUserLanguageModelRequest}
 */
proto.ondewo.s2t.AddDataToUserLanguageModelRequest.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.ondewo.s2t.AddDataToUserLanguageModelRequest;
  return proto.ondewo.s2t.AddDataToUserLanguageModelRequest.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.ondewo.s2t.AddDataToUserLanguageModelRequest} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.ondewo.s2t.AddDataToUserLanguageModelRequest}
 */
proto.ondewo.s2t.AddDataToUserLanguageModelRequest.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {string} */ (reader.readString());
      msg.setLanguageModelName(value);
      break;
    case 2:
      var value = /** @type {!Uint8Array} */ (reader.readBytes());
      msg.setZippedData(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.ondewo.s2t.AddDataToUserLanguageModelRequest.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.ondewo.s2t.AddDataToUserLanguageModelRequest.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.ondewo.s2t.AddDataToUserLanguageModelRequest} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.AddDataToUserLanguageModelRequest.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getLanguageModelName();
  if (f.length > 0) {
    writer.writeString(
      1,
      f
    );
  }
  f = message.getZippedData_asU8();
  if (f.length > 0) {
    writer.writeBytes(
      2,
      f
    );
  }
};


/**
 * optional string language_model_name = 1;
 * @return {string}
 */
proto.ondewo.s2t.AddDataToUserLanguageModelRequest.prototype.getLanguageModelName = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 1, ""));
};


/**
 * @param {string} value
 * @return {!proto.ondewo.s2t.AddDataToUserLanguageModelRequest} returns this
 */
proto.ondewo.s2t.AddDataToUserLanguageModelRequest.prototype.setLanguageModelName = function(value) {
  return jspb.Message.setProto3StringField(this, 1, value);
};


/**
 * optional bytes zipped_data = 2;
 * @return {!(string|Uint8Array)}
 */
proto.ondewo.s2t.AddDataToUserLanguageModelRequest.prototype.getZippedData = function() {
  return /** @type {!(string|Uint8Array)} */ (jspb.Message.getFieldWithDefault(this, 2, ""));
};


/**
 * optional bytes zipped_data = 2;
 * This is a type-conversion wrapper around `getZippedData()`
 * @return {string}
 */
proto.ondewo.s2t.AddDataToUserLanguageModelRequest.prototype.getZippedData_asB64 = function() {
  return /** @type {string} */ (jspb.Message.bytesAsB64(
      this.getZippedData()));
};


/**
 * optional bytes zipped_data = 2;
 * Note that Uint8Array is not supported on all browsers.
 * @see http://caniuse.com/Uint8Array
 * This is a type-conversion wrapper around `getZippedData()`
 * @return {!Uint8Array}
 */
proto.ondewo.s2t.AddDataToUserLanguageModelRequest.prototype.getZippedData_asU8 = function() {
  return /** @type {!Uint8Array} */ (jspb.Message.bytesAsU8(
      this.getZippedData()));
};


/**
 * @param {!(string|Uint8Array)} value
 * @return {!proto.ondewo.s2t.AddDataToUserLanguageModelRequest} returns this
 */
proto.ondewo.s2t.AddDataToUserLanguageModelRequest.prototype.setZippedData = function(value) {
  return jspb.Message.setProto3BytesField(this, 2, value);
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.ondewo.s2t.TrainUserLanguageModelRequest.prototype.toObject = function(opt_includeInstance) {
  return proto.ondewo.s2t.TrainUserLanguageModelRequest.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.ondewo.s2t.TrainUserLanguageModelRequest} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.TrainUserLanguageModelRequest.toObject = function(includeInstance, msg) {
  var f, obj = {
languageModelName: jspb.Message.getFieldWithDefault(msg, 1, ""),
order: jspb.Message.getFieldWithDefault(msg, 2, 0)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.ondewo.s2t.TrainUserLanguageModelRequest}
 */
proto.ondewo.s2t.TrainUserLanguageModelRequest.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.ondewo.s2t.TrainUserLanguageModelRequest;
  return proto.ondewo.s2t.TrainUserLanguageModelRequest.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.ondewo.s2t.TrainUserLanguageModelRequest} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.ondewo.s2t.TrainUserLanguageModelRequest}
 */
proto.ondewo.s2t.TrainUserLanguageModelRequest.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {string} */ (reader.readString());
      msg.setLanguageModelName(value);
      break;
    case 2:
      var value = /** @type {number} */ (reader.readInt64());
      msg.setOrder(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.ondewo.s2t.TrainUserLanguageModelRequest.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.ondewo.s2t.TrainUserLanguageModelRequest.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.ondewo.s2t.TrainUserLanguageModelRequest} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.TrainUserLanguageModelRequest.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getLanguageModelName();
  if (f.length > 0) {
    writer.writeString(
      1,
      f
    );
  }
  f = message.getOrder();
  if (f !== 0) {
    writer.writeInt64(
      2,
      f
    );
  }
};


/**
 * optional string language_model_name = 1;
 * @return {string}
 */
proto.ondewo.s2t.TrainUserLanguageModelRequest.prototype.getLanguageModelName = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 1, ""));
};


/**
 * @param {string} value
 * @return {!proto.ondewo.s2t.TrainUserLanguageModelRequest} returns this
 */
proto.ondewo.s2t.TrainUserLanguageModelRequest.prototype.setLanguageModelName = function(value) {
  return jspb.Message.setProto3StringField(this, 1, value);
};


/**
 * optional int64 order = 2;
 * @return {number}
 */
proto.ondewo.s2t.TrainUserLanguageModelRequest.prototype.getOrder = function() {
  return /** @type {number} */ (jspb.Message.getFieldWithDefault(this, 2, 0));
};


/**
 * @param {number} value
 * @return {!proto.ondewo.s2t.TrainUserLanguageModelRequest} returns this
 */
proto.ondewo.s2t.TrainUserLanguageModelRequest.prototype.setOrder = function(value) {
  return jspb.Message.setProto3IntField(this, 2, value);
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.ondewo.s2t.ListS2tNormalizationPipelinesRequest.prototype.toObject = function(opt_includeInstance) {
  return proto.ondewo.s2t.ListS2tNormalizationPipelinesRequest.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.ondewo.s2t.ListS2tNormalizationPipelinesRequest} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.ListS2tNormalizationPipelinesRequest.toObject = function(includeInstance, msg) {
  var f, obj = {
language: jspb.Message.getFieldWithDefault(msg, 1, "")
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.ondewo.s2t.ListS2tNormalizationPipelinesRequest}
 */
proto.ondewo.s2t.ListS2tNormalizationPipelinesRequest.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.ondewo.s2t.ListS2tNormalizationPipelinesRequest;
  return proto.ondewo.s2t.ListS2tNormalizationPipelinesRequest.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.ondewo.s2t.ListS2tNormalizationPipelinesRequest} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.ondewo.s2t.ListS2tNormalizationPipelinesRequest}
 */
proto.ondewo.s2t.ListS2tNormalizationPipelinesRequest.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {string} */ (reader.readString());
      msg.setLanguage(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.ondewo.s2t.ListS2tNormalizationPipelinesRequest.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.ondewo.s2t.ListS2tNormalizationPipelinesRequest.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.ondewo.s2t.ListS2tNormalizationPipelinesRequest} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.ListS2tNormalizationPipelinesRequest.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getLanguage();
  if (f.length > 0) {
    writer.writeString(
      1,
      f
    );
  }
};


/**
 * optional string language = 1;
 * @return {string}
 */
proto.ondewo.s2t.ListS2tNormalizationPipelinesRequest.prototype.getLanguage = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 1, ""));
};


/**
 * @param {string} value
 * @return {!proto.ondewo.s2t.ListS2tNormalizationPipelinesRequest} returns this
 */
proto.ondewo.s2t.ListS2tNormalizationPipelinesRequest.prototype.setLanguage = function(value) {
  return jspb.Message.setProto3StringField(this, 1, value);
};



/**
 * List of repeated fields within this message type.
 * @private {!Array<number>}
 * @const
 */
proto.ondewo.s2t.ListS2tNormalizationPipelinesResponse.repeatedFields_ = [1];



if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.ondewo.s2t.ListS2tNormalizationPipelinesResponse.prototype.toObject = function(opt_includeInstance) {
  return proto.ondewo.s2t.ListS2tNormalizationPipelinesResponse.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.ondewo.s2t.ListS2tNormalizationPipelinesResponse} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.ListS2tNormalizationPipelinesResponse.toObject = function(includeInstance, msg) {
  var f, obj = {
s2tNormalizationPipelinesList: (f = jspb.Message.getRepeatedField(msg, 1)) == null ? undefined : f
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.ondewo.s2t.ListS2tNormalizationPipelinesResponse}
 */
proto.ondewo.s2t.ListS2tNormalizationPipelinesResponse.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.ondewo.s2t.ListS2tNormalizationPipelinesResponse;
  return proto.ondewo.s2t.ListS2tNormalizationPipelinesResponse.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.ondewo.s2t.ListS2tNormalizationPipelinesResponse} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.ondewo.s2t.ListS2tNormalizationPipelinesResponse}
 */
proto.ondewo.s2t.ListS2tNormalizationPipelinesResponse.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {string} */ (reader.readString());
      msg.addS2tNormalizationPipelines(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.ondewo.s2t.ListS2tNormalizationPipelinesResponse.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.ondewo.s2t.ListS2tNormalizationPipelinesResponse.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.ondewo.s2t.ListS2tNormalizationPipelinesResponse} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.ondewo.s2t.ListS2tNormalizationPipelinesResponse.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getS2tNormalizationPipelinesList();
  if (f.length > 0) {
    writer.writeRepeatedString(
      1,
      f
    );
  }
};


/**
 * repeated string s2t_normalization_pipelines = 1;
 * @return {!Array<string>}
 */
proto.ondewo.s2t.ListS2tNormalizationPipelinesResponse.prototype.getS2tNormalizationPipelinesList = function() {
  return /** @type {!Array<string>} */ (jspb.Message.getRepeatedField(this, 1));
};


/**
 * @param {!Array<string>} value
 * @return {!proto.ondewo.s2t.ListS2tNormalizationPipelinesResponse} returns this
 */
proto.ondewo.s2t.ListS2tNormalizationPipelinesResponse.prototype.setS2tNormalizationPipelinesList = function(value) {
  return jspb.Message.setField(this, 1, value || []);
};


/**
 * @param {string} value
 * @param {number=} opt_index
 * @return {!proto.ondewo.s2t.ListS2tNormalizationPipelinesResponse} returns this
 */
proto.ondewo.s2t.ListS2tNormalizationPipelinesResponse.prototype.addS2tNormalizationPipelines = function(value, opt_index) {
  return jspb.Message.addToRepeatedField(this, 1, value, opt_index);
};


/**
 * Clears the list making it empty but non-null.
 * @return {!proto.ondewo.s2t.ListS2tNormalizationPipelinesResponse} returns this
 */
proto.ondewo.s2t.ListS2tNormalizationPipelinesResponse.prototype.clearS2tNormalizationPipelinesList = function() {
  return this.setS2tNormalizationPipelinesList([]);
};


/**
 * @enum {number}
 */
proto.ondewo.s2t.Decoding = {
  DEFAULT: 0,
  GREEDY: 1,
  BEAM_SEARCH_WITH_LM: 2,
  BEAM_SEARCH: 3
};

/**
 * @enum {number}
 */
proto.ondewo.s2t.InferenceBackend = {
  INFERENCE_BACKEND_UNKNOWN: 0,
  INFERENCE_BACKEND_PYTORCH: 1,
  INFERENCE_BACKEND_FLAX: 2,
  INFERENCE_BACKEND_CLOUD_SERVICE_AMAZON: 3,
  INFERENCE_BACKEND_CLOUD_SERVICE_DEEPGRAM: 4,
  INFERENCE_BACKEND_CLOUD_SERVICE_GOOGLE: 5,
  INFERENCE_BACKEND_CLOUD_SERVICE_MICROSOFT: 6
};

/**
 * @enum {number}
 */
proto.ondewo.s2t.ServiceTier = {
  SERVICE_TIER_UNSPECIFIED: 0,
  SERVICE_TIER_AUTO: 1,
  SERVICE_TIER_DEFAULT: 2,
  SERVICE_TIER_FLEX: 3,
  SERVICE_TIER_SCALE: 4,
  SERVICE_TIER_PRIORITY: 5
};

/**
 * @enum {number}
 */
proto.ondewo.s2t.Verbosity = {
  VERBOSITY_UNSPECIFIED: 0,
  VERBOSITY_LOW: 1,
  VERBOSITY_MEDIUM: 2,
  VERBOSITY_HIGH: 3
};

/**
 * @enum {number}
 */
proto.ondewo.s2t.ReasoningEffort = {
  REASONING_EFFORT_UNSPECIFIED: 0,
  REASONING_EFFORT_MINIMAL: 1,
  REASONING_EFFORT_LOW: 2,
  REASONING_EFFORT_MEDIUM: 3,
  REASONING_EFFORT_HIGH: 4
};

/**
 * @enum {number}
 */
proto.ondewo.s2t.VadMethod = {
  VAD_METHOD_UNSPECIFIED: 0,
  VAD_METHOD_PYANNOTE: 1,
  VAD_METHOD_SILERO: 2
};

/**
 * @enum {number}
 */
proto.ondewo.s2t.TsdMethod = {
  TSD_METHOD_UNSPECIFIED: 0,
  TSD_METHOD_NONE: 1,
  TSD_METHOD_PYANNOTE: 2,
  TSD_METHOD_WESPEAKER: 3
};

goog.object.extend(exports, proto.ondewo.s2t);
