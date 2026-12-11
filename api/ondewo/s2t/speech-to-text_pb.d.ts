// package: ondewo.s2t
// file: ondewo/s2t/speech-to-text.proto

/* tslint:disable */
/* eslint-disable */

import * as jspb from "google-protobuf";
import * as google_protobuf_empty_pb from "google-protobuf/google/protobuf/empty_pb";
import * as google_protobuf_struct_pb from "google-protobuf/google/protobuf/struct_pb";

export class TranscribeRequestConfig extends jspb.Message { 
    getS2tPipelineId(): string;
    setS2tPipelineId(value: string): TranscribeRequestConfig;
    getDecoding(): Decoding;
    setDecoding(value: Decoding): TranscribeRequestConfig;

    hasLanguageModelName(): boolean;
    clearLanguageModelName(): void;
    getLanguageModelName(): string;
    setLanguageModelName(value: string): TranscribeRequestConfig;

    hasPostProcessing(): boolean;
    clearPostProcessing(): void;
    getPostProcessing(): PostProcessingOptions | undefined;
    setPostProcessing(value?: PostProcessingOptions): TranscribeRequestConfig;

    hasUtteranceDetection(): boolean;
    clearUtteranceDetection(): void;
    getUtteranceDetection(): UtteranceDetectionOptions | undefined;
    setUtteranceDetection(value?: UtteranceDetectionOptions): TranscribeRequestConfig;

    hasPyannote(): boolean;
    clearPyannote(): void;
    getPyannote(): Pyannote | undefined;
    setPyannote(value?: Pyannote): TranscribeRequestConfig;

    hasSilero(): boolean;
    clearSilero(): void;
    getSilero(): Silero | undefined;
    setSilero(value?: Silero): TranscribeRequestConfig;

    hasReturnOptions(): boolean;
    clearReturnOptions(): void;
    getReturnOptions(): TranscriptionReturnOptions | undefined;
    setReturnOptions(value?: TranscriptionReturnOptions): TranscribeRequestConfig;

    hasLanguage(): boolean;
    clearLanguage(): void;
    getLanguage(): string | undefined;
    setLanguage(value: string): TranscribeRequestConfig;

    hasTask(): boolean;
    clearTask(): void;
    getTask(): string | undefined;
    setTask(value: string): TranscribeRequestConfig;

    hasS2tServiceConfig(): boolean;
    clearS2tServiceConfig(): void;
    getS2tServiceConfig(): google_protobuf_struct_pb.Struct | undefined;
    setS2tServiceConfig(value?: google_protobuf_struct_pb.Struct): TranscribeRequestConfig;

    hasS2tCloudProviderConfig(): boolean;
    clearS2tCloudProviderConfig(): void;
    getS2tCloudProviderConfig(): S2tCloudProviderConfig | undefined;
    setS2tCloudProviderConfig(value?: S2tCloudProviderConfig): TranscribeRequestConfig;

    hasAcousticModelLookahead(): boolean;
    clearAcousticModelLookahead(): void;
    getAcousticModelLookahead(): number | undefined;
    setAcousticModelLookahead(value: number): TranscribeRequestConfig;

    getOneofLanguageModelNameCase(): TranscribeRequestConfig.OneofLanguageModelNameCase;
    getOneofPostProcessingCase(): TranscribeRequestConfig.OneofPostProcessingCase;
    getOneofUtteranceDetectionCase(): TranscribeRequestConfig.OneofUtteranceDetectionCase;
    getVoiceActivityDetectionCase(): TranscribeRequestConfig.VoiceActivityDetectionCase;
    getOneofReturnOptionsCase(): TranscribeRequestConfig.OneofReturnOptionsCase;

    serializeBinary(): Uint8Array;
    toObject(includeInstance?: boolean): TranscribeRequestConfig.AsObject;
    static toObject(includeInstance: boolean, msg: TranscribeRequestConfig): TranscribeRequestConfig.AsObject;
    static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
    static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
    static serializeBinaryToWriter(message: TranscribeRequestConfig, writer: jspb.BinaryWriter): void;
    static deserializeBinary(bytes: Uint8Array): TranscribeRequestConfig;
    static deserializeBinaryFromReader(message: TranscribeRequestConfig, reader: jspb.BinaryReader): TranscribeRequestConfig;
}

export namespace TranscribeRequestConfig {
    export type AsObject = {
        s2tPipelineId: string,
        decoding: Decoding,
        languageModelName: string,
        postProcessing?: PostProcessingOptions.AsObject,
        utteranceDetection?: UtteranceDetectionOptions.AsObject,
        pyannote?: Pyannote.AsObject,
        silero?: Silero.AsObject,
        returnOptions?: TranscriptionReturnOptions.AsObject,
        language?: string,
        task?: string,
        s2tServiceConfig?: google_protobuf_struct_pb.Struct.AsObject,
        s2tCloudProviderConfig?: S2tCloudProviderConfig.AsObject,
        acousticModelLookahead?: number,
    }

    export enum OneofLanguageModelNameCase {
        ONEOF_LANGUAGE_MODEL_NAME_NOT_SET = 0,
        LANGUAGE_MODEL_NAME = 3,
    }

    export enum OneofPostProcessingCase {
        ONEOF_POST_PROCESSING_NOT_SET = 0,
        POST_PROCESSING = 4,
    }

    export enum OneofUtteranceDetectionCase {
        ONEOF_UTTERANCE_DETECTION_NOT_SET = 0,
        UTTERANCE_DETECTION = 5,
    }

    export enum VoiceActivityDetectionCase {
        VOICE_ACTIVITY_DETECTION_NOT_SET = 0,
        PYANNOTE = 6,
        SILERO = 13,
    }

    export enum OneofReturnOptionsCase {
        ONEOF_RETURN_OPTIONS_NOT_SET = 0,
        RETURN_OPTIONS = 8,
    }

}

export class S2tCloudProviderConfig extends jspb.Message { 

    hasS2tCloudProviderConfigAmazon(): boolean;
    clearS2tCloudProviderConfigAmazon(): void;
    getS2tCloudProviderConfigAmazon(): S2tCloudProviderConfigAmazon | undefined;
    setS2tCloudProviderConfigAmazon(value?: S2tCloudProviderConfigAmazon): S2tCloudProviderConfig;

    hasS2tCloudProviderConfigDeepgram(): boolean;
    clearS2tCloudProviderConfigDeepgram(): void;
    getS2tCloudProviderConfigDeepgram(): S2tCloudProviderConfigDeepgram | undefined;
    setS2tCloudProviderConfigDeepgram(value?: S2tCloudProviderConfigDeepgram): S2tCloudProviderConfig;

    hasS2tCloudProviderConfigGoogle(): boolean;
    clearS2tCloudProviderConfigGoogle(): void;
    getS2tCloudProviderConfigGoogle(): S2tCloudProviderConfigGoogle | undefined;
    setS2tCloudProviderConfigGoogle(value?: S2tCloudProviderConfigGoogle): S2tCloudProviderConfig;

    hasS2tCloudProviderConfigMicrosoft(): boolean;
    clearS2tCloudProviderConfigMicrosoft(): void;
    getS2tCloudProviderConfigMicrosoft(): S2tCloudProviderConfigMicrosoft | undefined;
    setS2tCloudProviderConfigMicrosoft(value?: S2tCloudProviderConfigMicrosoft): S2tCloudProviderConfig;

    serializeBinary(): Uint8Array;
    toObject(includeInstance?: boolean): S2tCloudProviderConfig.AsObject;
    static toObject(includeInstance: boolean, msg: S2tCloudProviderConfig): S2tCloudProviderConfig.AsObject;
    static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
    static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
    static serializeBinaryToWriter(message: S2tCloudProviderConfig, writer: jspb.BinaryWriter): void;
    static deserializeBinary(bytes: Uint8Array): S2tCloudProviderConfig;
    static deserializeBinaryFromReader(message: S2tCloudProviderConfig, reader: jspb.BinaryReader): S2tCloudProviderConfig;
}

export namespace S2tCloudProviderConfig {
    export type AsObject = {
        s2tCloudProviderConfigAmazon?: S2tCloudProviderConfigAmazon.AsObject,
        s2tCloudProviderConfigDeepgram?: S2tCloudProviderConfigDeepgram.AsObject,
        s2tCloudProviderConfigGoogle?: S2tCloudProviderConfigGoogle.AsObject,
        s2tCloudProviderConfigMicrosoft?: S2tCloudProviderConfigMicrosoft.AsObject,
    }
}

export class S2tCloudProviderConfigAmazon extends jspb.Message { 

    hasEnablePartialResultsStabilization(): boolean;
    clearEnablePartialResultsStabilization(): void;
    getEnablePartialResultsStabilization(): boolean | undefined;
    setEnablePartialResultsStabilization(value: boolean): S2tCloudProviderConfigAmazon;

    hasPartialResultsStability(): boolean;
    clearPartialResultsStability(): void;
    getPartialResultsStability(): string | undefined;
    setPartialResultsStability(value: string): S2tCloudProviderConfigAmazon;

    hasLanguageModelName(): boolean;
    clearLanguageModelName(): void;
    getLanguageModelName(): string | undefined;
    setLanguageModelName(value: string): S2tCloudProviderConfigAmazon;

    hasVocabularyName(): boolean;
    clearVocabularyName(): void;
    getVocabularyName(): string | undefined;
    setVocabularyName(value: string): S2tCloudProviderConfigAmazon;

    serializeBinary(): Uint8Array;
    toObject(includeInstance?: boolean): S2tCloudProviderConfigAmazon.AsObject;
    static toObject(includeInstance: boolean, msg: S2tCloudProviderConfigAmazon): S2tCloudProviderConfigAmazon.AsObject;
    static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
    static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
    static serializeBinaryToWriter(message: S2tCloudProviderConfigAmazon, writer: jspb.BinaryWriter): void;
    static deserializeBinary(bytes: Uint8Array): S2tCloudProviderConfigAmazon;
    static deserializeBinaryFromReader(message: S2tCloudProviderConfigAmazon, reader: jspb.BinaryReader): S2tCloudProviderConfigAmazon;
}

export namespace S2tCloudProviderConfigAmazon {
    export type AsObject = {
        enablePartialResultsStabilization?: boolean,
        partialResultsStability?: string,
        languageModelName?: string,
        vocabularyName?: string,
    }
}

export class S2tCloudProviderConfigDeepgram extends jspb.Message { 

    hasPunctuate(): boolean;
    clearPunctuate(): void;
    getPunctuate(): boolean | undefined;
    setPunctuate(value: boolean): S2tCloudProviderConfigDeepgram;

    hasSmartFormat(): boolean;
    clearSmartFormat(): void;
    getSmartFormat(): boolean | undefined;
    setSmartFormat(value: boolean): S2tCloudProviderConfigDeepgram;

    hasNumerals(): boolean;
    clearNumerals(): void;
    getNumerals(): boolean | undefined;
    setNumerals(value: boolean): S2tCloudProviderConfigDeepgram;

    hasMeasurements(): boolean;
    clearMeasurements(): void;
    getMeasurements(): boolean | undefined;
    setMeasurements(value: boolean): S2tCloudProviderConfigDeepgram;

    hasDictation(): boolean;
    clearDictation(): void;
    getDictation(): boolean | undefined;
    setDictation(value: boolean): S2tCloudProviderConfigDeepgram;

    serializeBinary(): Uint8Array;
    toObject(includeInstance?: boolean): S2tCloudProviderConfigDeepgram.AsObject;
    static toObject(includeInstance: boolean, msg: S2tCloudProviderConfigDeepgram): S2tCloudProviderConfigDeepgram.AsObject;
    static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
    static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
    static serializeBinaryToWriter(message: S2tCloudProviderConfigDeepgram, writer: jspb.BinaryWriter): void;
    static deserializeBinary(bytes: Uint8Array): S2tCloudProviderConfigDeepgram;
    static deserializeBinaryFromReader(message: S2tCloudProviderConfigDeepgram, reader: jspb.BinaryReader): S2tCloudProviderConfigDeepgram;
}

export namespace S2tCloudProviderConfigDeepgram {
    export type AsObject = {
        punctuate?: boolean,
        smartFormat?: boolean,
        numerals?: boolean,
        measurements?: boolean,
        dictation?: boolean,
    }
}

export class S2tCloudProviderConfigGoogle extends jspb.Message { 

    hasEnableAutomaticPunctuation(): boolean;
    clearEnableAutomaticPunctuation(): void;
    getEnableAutomaticPunctuation(): boolean | undefined;
    setEnableAutomaticPunctuation(value: boolean): S2tCloudProviderConfigGoogle;

    hasEnableWordTimeOffsets(): boolean;
    clearEnableWordTimeOffsets(): void;
    getEnableWordTimeOffsets(): boolean | undefined;
    setEnableWordTimeOffsets(value: boolean): S2tCloudProviderConfigGoogle;

    hasEnableWordConfidence(): boolean;
    clearEnableWordConfidence(): void;
    getEnableWordConfidence(): boolean | undefined;
    setEnableWordConfidence(value: boolean): S2tCloudProviderConfigGoogle;

    hasTranscriptNormalization(): boolean;
    clearTranscriptNormalization(): void;
    getTranscriptNormalization(): boolean | undefined;
    setTranscriptNormalization(value: boolean): S2tCloudProviderConfigGoogle;

    hasMaxAlternatives(): boolean;
    clearMaxAlternatives(): void;
    getMaxAlternatives(): number | undefined;
    setMaxAlternatives(value: number): S2tCloudProviderConfigGoogle;

    serializeBinary(): Uint8Array;
    toObject(includeInstance?: boolean): S2tCloudProviderConfigGoogle.AsObject;
    static toObject(includeInstance: boolean, msg: S2tCloudProviderConfigGoogle): S2tCloudProviderConfigGoogle.AsObject;
    static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
    static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
    static serializeBinaryToWriter(message: S2tCloudProviderConfigGoogle, writer: jspb.BinaryWriter): void;
    static deserializeBinary(bytes: Uint8Array): S2tCloudProviderConfigGoogle;
    static deserializeBinaryFromReader(message: S2tCloudProviderConfigGoogle, reader: jspb.BinaryReader): S2tCloudProviderConfigGoogle;
}

export namespace S2tCloudProviderConfigGoogle {
    export type AsObject = {
        enableAutomaticPunctuation?: boolean,
        enableWordTimeOffsets?: boolean,
        enableWordConfidence?: boolean,
        transcriptNormalization?: boolean,
        maxAlternatives?: number,
    }
}

export class S2tCloudProviderConfigMicrosoft extends jspb.Message { 

    hasUseFastTranscriptionApi(): boolean;
    clearUseFastTranscriptionApi(): void;
    getUseFastTranscriptionApi(): boolean | undefined;
    setUseFastTranscriptionApi(value: boolean): S2tCloudProviderConfigMicrosoft;

    hasUseDetailedOutputFormat(): boolean;
    clearUseDetailedOutputFormat(): void;
    getUseDetailedOutputFormat(): boolean | undefined;
    setUseDetailedOutputFormat(value: boolean): S2tCloudProviderConfigMicrosoft;

    serializeBinary(): Uint8Array;
    toObject(includeInstance?: boolean): S2tCloudProviderConfigMicrosoft.AsObject;
    static toObject(includeInstance: boolean, msg: S2tCloudProviderConfigMicrosoft): S2tCloudProviderConfigMicrosoft.AsObject;
    static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
    static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
    static serializeBinaryToWriter(message: S2tCloudProviderConfigMicrosoft, writer: jspb.BinaryWriter): void;
    static deserializeBinary(bytes: Uint8Array): S2tCloudProviderConfigMicrosoft;
    static deserializeBinaryFromReader(message: S2tCloudProviderConfigMicrosoft, reader: jspb.BinaryReader): S2tCloudProviderConfigMicrosoft;
}

export namespace S2tCloudProviderConfigMicrosoft {
    export type AsObject = {
        useFastTranscriptionApi?: boolean,
        useDetailedOutputFormat?: boolean,
    }
}

export class TranscriptionReturnOptions extends jspb.Message { 
    getReturnStartOfSpeech(): boolean;
    setReturnStartOfSpeech(value: boolean): TranscriptionReturnOptions;
    getReturnAudio(): boolean;
    setReturnAudio(value: boolean): TranscriptionReturnOptions;
    getReturnConfidenceScore(): boolean;
    setReturnConfidenceScore(value: boolean): TranscriptionReturnOptions;
    getReturnAlternativeTranscriptions(): boolean;
    setReturnAlternativeTranscriptions(value: boolean): TranscriptionReturnOptions;
    getReturnAlternativeTranscriptionsNr(): number;
    setReturnAlternativeTranscriptionsNr(value: number): TranscriptionReturnOptions;
    getReturnAlternativeWords(): boolean;
    setReturnAlternativeWords(value: boolean): TranscriptionReturnOptions;
    getReturnAlternativeWordsNr(): number;
    setReturnAlternativeWordsNr(value: number): TranscriptionReturnOptions;
    getReturnWordTiming(): boolean;
    setReturnWordTiming(value: boolean): TranscriptionReturnOptions;
    getReturnEndOfSpeechCandidate(): boolean;
    setReturnEndOfSpeechCandidate(value: boolean): TranscriptionReturnOptions;
    getReturnTurnDecisions(): boolean;
    setReturnTurnDecisions(value: boolean): TranscriptionReturnOptions;
    getReturnProcessingMetrics(): boolean;
    setReturnProcessingMetrics(value: boolean): TranscriptionReturnOptions;

    serializeBinary(): Uint8Array;
    toObject(includeInstance?: boolean): TranscriptionReturnOptions.AsObject;
    static toObject(includeInstance: boolean, msg: TranscriptionReturnOptions): TranscriptionReturnOptions.AsObject;
    static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
    static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
    static serializeBinaryToWriter(message: TranscriptionReturnOptions, writer: jspb.BinaryWriter): void;
    static deserializeBinary(bytes: Uint8Array): TranscriptionReturnOptions;
    static deserializeBinaryFromReader(message: TranscriptionReturnOptions, reader: jspb.BinaryReader): TranscriptionReturnOptions;
}

export namespace TranscriptionReturnOptions {
    export type AsObject = {
        returnStartOfSpeech: boolean,
        returnAudio: boolean,
        returnConfidenceScore: boolean,
        returnAlternativeTranscriptions: boolean,
        returnAlternativeTranscriptionsNr: number,
        returnAlternativeWords: boolean,
        returnAlternativeWordsNr: number,
        returnWordTiming: boolean,
        returnEndOfSpeechCandidate: boolean,
        returnTurnDecisions: boolean,
        returnProcessingMetrics: boolean,
    }
}

export class UtteranceDetectionOptions extends jspb.Message { 

    hasTranscribeNotFinal(): boolean;
    clearTranscribeNotFinal(): void;
    getTranscribeNotFinal(): boolean;
    setTranscribeNotFinal(value: boolean): UtteranceDetectionOptions;
    getNextChunkTimeout(): number;
    setNextChunkTimeout(value: number): UtteranceDetectionOptions;

    hasTurnDetection(): boolean;
    clearTurnDetection(): void;
    getTurnDetection(): TurnDetectionOptions | undefined;
    setTurnDetection(value?: TurnDetectionOptions): UtteranceDetectionOptions;

    hasMinAudioChunkSize(): boolean;
    clearMinAudioChunkSize(): void;
    getMinAudioChunkSize(): number | undefined;
    setMinAudioChunkSize(value: number): UtteranceDetectionOptions;

    hasTranscribeNotFinalPeriodSeconds(): boolean;
    clearTranscribeNotFinalPeriodSeconds(): void;
    getTranscribeNotFinalPeriodSeconds(): number | undefined;
    setTranscribeNotFinalPeriodSeconds(value: number): UtteranceDetectionOptions;

    getOneofTranscribeNotFinalCase(): UtteranceDetectionOptions.OneofTranscribeNotFinalCase;
    getOneofTurnDetectionCase(): UtteranceDetectionOptions.OneofTurnDetectionCase;

    serializeBinary(): Uint8Array;
    toObject(includeInstance?: boolean): UtteranceDetectionOptions.AsObject;
    static toObject(includeInstance: boolean, msg: UtteranceDetectionOptions): UtteranceDetectionOptions.AsObject;
    static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
    static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
    static serializeBinaryToWriter(message: UtteranceDetectionOptions, writer: jspb.BinaryWriter): void;
    static deserializeBinary(bytes: Uint8Array): UtteranceDetectionOptions;
    static deserializeBinaryFromReader(message: UtteranceDetectionOptions, reader: jspb.BinaryReader): UtteranceDetectionOptions;
}

export namespace UtteranceDetectionOptions {
    export type AsObject = {
        transcribeNotFinal: boolean,
        nextChunkTimeout: number,
        turnDetection?: TurnDetectionOptions.AsObject,
        minAudioChunkSize?: number,
        transcribeNotFinalPeriodSeconds?: number,
    }

    export enum OneofTranscribeNotFinalCase {
        ONEOF_TRANSCRIBE_NOT_FINAL_NOT_SET = 0,
        TRANSCRIBE_NOT_FINAL = 1,
    }

    export enum OneofTurnDetectionCase {
        ONEOF_TURN_DETECTION_NOT_SET = 0,
        TURN_DETECTION = 3,
    }

}

export class PostProcessingOptions extends jspb.Message { 
    getSpellingCorrection(): boolean;
    setSpellingCorrection(value: boolean): PostProcessingOptions;
    getNormalize(): boolean;
    setNormalize(value: boolean): PostProcessingOptions;

    hasConfig(): boolean;
    clearConfig(): void;
    getConfig(): PostProcessing | undefined;
    setConfig(value?: PostProcessing): PostProcessingOptions;
    getLlmPostProcessing(): boolean;
    setLlmPostProcessing(value: boolean): PostProcessingOptions;

    serializeBinary(): Uint8Array;
    toObject(includeInstance?: boolean): PostProcessingOptions.AsObject;
    static toObject(includeInstance: boolean, msg: PostProcessingOptions): PostProcessingOptions.AsObject;
    static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
    static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
    static serializeBinaryToWriter(message: PostProcessingOptions, writer: jspb.BinaryWriter): void;
    static deserializeBinary(bytes: Uint8Array): PostProcessingOptions;
    static deserializeBinaryFromReader(message: PostProcessingOptions, reader: jspb.BinaryReader): PostProcessingOptions;
}

export namespace PostProcessingOptions {
    export type AsObject = {
        spellingCorrection: boolean,
        normalize: boolean,
        config?: PostProcessing.AsObject,
        llmPostProcessing: boolean,
    }
}

export class Transcription extends jspb.Message { 
    getTranscription(): string;
    setTranscription(value: string): Transcription;
    getConfidenceScore(): number;
    setConfidenceScore(value: number): Transcription;
    clearWordsList(): void;
    getWordsList(): Array<WordDetail>;
    setWordsList(value: Array<WordDetail>): Transcription;
    addWords(value?: WordDetail, index?: number): WordDetail;
    clearAlternativesList(): void;
    getAlternativesList(): Array<TranscriptionAlternative>;
    setAlternativesList(value: Array<TranscriptionAlternative>): Transcription;
    addAlternatives(value?: TranscriptionAlternative, index?: number): TranscriptionAlternative;
    getDetectedLanguage(): string;
    setDetectedLanguage(value: string): Transcription;

    serializeBinary(): Uint8Array;
    toObject(includeInstance?: boolean): Transcription.AsObject;
    static toObject(includeInstance: boolean, msg: Transcription): Transcription.AsObject;
    static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
    static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
    static serializeBinaryToWriter(message: Transcription, writer: jspb.BinaryWriter): void;
    static deserializeBinary(bytes: Uint8Array): Transcription;
    static deserializeBinaryFromReader(message: Transcription, reader: jspb.BinaryReader): Transcription;
}

export namespace Transcription {
    export type AsObject = {
        transcription: string,
        confidenceScore: number,
        wordsList: Array<WordDetail.AsObject>,
        alternativesList: Array<TranscriptionAlternative.AsObject>,
        detectedLanguage: string,
    }
}

export class TranscriptionAlternative extends jspb.Message { 
    getTranscript(): string;
    setTranscript(value: string): TranscriptionAlternative;
    getConfidence(): number;
    setConfidence(value: number): TranscriptionAlternative;
    clearWordsList(): void;
    getWordsList(): Array<WordDetail>;
    setWordsList(value: Array<WordDetail>): TranscriptionAlternative;
    addWords(value?: WordDetail, index?: number): WordDetail;

    serializeBinary(): Uint8Array;
    toObject(includeInstance?: boolean): TranscriptionAlternative.AsObject;
    static toObject(includeInstance: boolean, msg: TranscriptionAlternative): TranscriptionAlternative.AsObject;
    static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
    static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
    static serializeBinaryToWriter(message: TranscriptionAlternative, writer: jspb.BinaryWriter): void;
    static deserializeBinary(bytes: Uint8Array): TranscriptionAlternative;
    static deserializeBinaryFromReader(message: TranscriptionAlternative, reader: jspb.BinaryReader): TranscriptionAlternative;
}

export namespace TranscriptionAlternative {
    export type AsObject = {
        transcript: string,
        confidence: number,
        wordsList: Array<WordDetail.AsObject>,
    }
}

export class WordDetail extends jspb.Message { 
    getStartTime(): number;
    setStartTime(value: number): WordDetail;
    getEndTime(): number;
    setEndTime(value: number): WordDetail;
    getWord(): string;
    setWord(value: string): WordDetail;
    getConfidence(): number;
    setConfidence(value: number): WordDetail;
    clearWordAlternativesList(): void;
    getWordAlternativesList(): Array<WordAlternative>;
    setWordAlternativesList(value: Array<WordAlternative>): WordDetail;
    addWordAlternatives(value?: WordAlternative, index?: number): WordAlternative;

    serializeBinary(): Uint8Array;
    toObject(includeInstance?: boolean): WordDetail.AsObject;
    static toObject(includeInstance: boolean, msg: WordDetail): WordDetail.AsObject;
    static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
    static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
    static serializeBinaryToWriter(message: WordDetail, writer: jspb.BinaryWriter): void;
    static deserializeBinary(bytes: Uint8Array): WordDetail;
    static deserializeBinaryFromReader(message: WordDetail, reader: jspb.BinaryReader): WordDetail;
}

export namespace WordDetail {
    export type AsObject = {
        startTime: number,
        endTime: number,
        word: string,
        confidence: number,
        wordAlternativesList: Array<WordAlternative.AsObject>,
    }
}

export class WordAlternative extends jspb.Message { 
    getWord(): string;
    setWord(value: string): WordAlternative;
    getConfidence(): number;
    setConfidence(value: number): WordAlternative;

    serializeBinary(): Uint8Array;
    toObject(includeInstance?: boolean): WordAlternative.AsObject;
    static toObject(includeInstance: boolean, msg: WordAlternative): WordAlternative.AsObject;
    static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
    static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
    static serializeBinaryToWriter(message: WordAlternative, writer: jspb.BinaryWriter): void;
    static deserializeBinary(bytes: Uint8Array): WordAlternative;
    static deserializeBinaryFromReader(message: WordAlternative, reader: jspb.BinaryReader): WordAlternative;
}

export namespace WordAlternative {
    export type AsObject = {
        word: string,
        confidence: number,
    }
}

export class TranscribeStreamRequest extends jspb.Message { 
    getAudioChunk(): Uint8Array | string;
    getAudioChunk_asU8(): Uint8Array;
    getAudioChunk_asB64(): string;
    setAudioChunk(value: Uint8Array | string): TranscribeStreamRequest;
    getEndOfStream(): boolean;
    setEndOfStream(value: boolean): TranscribeStreamRequest;

    hasConfig(): boolean;
    clearConfig(): void;
    getConfig(): TranscribeRequestConfig | undefined;
    setConfig(value?: TranscribeRequestConfig): TranscribeStreamRequest;
    getMuteAudio(): boolean;
    setMuteAudio(value: boolean): TranscribeStreamRequest;

    serializeBinary(): Uint8Array;
    toObject(includeInstance?: boolean): TranscribeStreamRequest.AsObject;
    static toObject(includeInstance: boolean, msg: TranscribeStreamRequest): TranscribeStreamRequest.AsObject;
    static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
    static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
    static serializeBinaryToWriter(message: TranscribeStreamRequest, writer: jspb.BinaryWriter): void;
    static deserializeBinary(bytes: Uint8Array): TranscribeStreamRequest;
    static deserializeBinaryFromReader(message: TranscribeStreamRequest, reader: jspb.BinaryReader): TranscribeStreamRequest;
}

export namespace TranscribeStreamRequest {
    export type AsObject = {
        audioChunk: Uint8Array | string,
        endOfStream: boolean,
        config?: TranscribeRequestConfig.AsObject,
        muteAudio: boolean,
    }
}

export class TranscribeStreamResponse extends jspb.Message { 
    clearTranscriptionsList(): void;
    getTranscriptionsList(): Array<Transcription>;
    setTranscriptionsList(value: Array<Transcription>): TranscribeStreamResponse;
    addTranscriptions(value?: Transcription, index?: number): Transcription;
    getTime(): number;
    setTime(value: number): TranscribeStreamResponse;
    getFinal(): boolean;
    setFinal(value: boolean): TranscribeStreamResponse;
    getReturnAudio(): boolean;
    setReturnAudio(value: boolean): TranscribeStreamResponse;
    getAudio(): Uint8Array | string;
    getAudio_asU8(): Uint8Array;
    getAudio_asB64(): string;
    setAudio(value: Uint8Array | string): TranscribeStreamResponse;
    getUtteranceStart(): boolean;
    setUtteranceStart(value: boolean): TranscribeStreamResponse;
    getAudioUuid(): string;
    setAudioUuid(value: string): TranscribeStreamResponse;
    getEndOfSpeechCandidate(): boolean;
    setEndOfSpeechCandidate(value: boolean): TranscribeStreamResponse;

    hasTurnDecision(): boolean;
    clearTurnDecision(): void;
    getTurnDecision(): TurnDecision | undefined;
    setTurnDecision(value?: TurnDecision): TranscribeStreamResponse;

    hasProcessingMetrics(): boolean;
    clearProcessingMetrics(): void;
    getProcessingMetrics(): ProcessingMetrics | undefined;
    setProcessingMetrics(value?: ProcessingMetrics): TranscribeStreamResponse;

    hasConfig(): boolean;
    clearConfig(): void;
    getConfig(): TranscribeRequestConfig | undefined;
    setConfig(value?: TranscribeRequestConfig): TranscribeStreamResponse;

    getOneofConfigCase(): TranscribeStreamResponse.OneofConfigCase;

    serializeBinary(): Uint8Array;
    toObject(includeInstance?: boolean): TranscribeStreamResponse.AsObject;
    static toObject(includeInstance: boolean, msg: TranscribeStreamResponse): TranscribeStreamResponse.AsObject;
    static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
    static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
    static serializeBinaryToWriter(message: TranscribeStreamResponse, writer: jspb.BinaryWriter): void;
    static deserializeBinary(bytes: Uint8Array): TranscribeStreamResponse;
    static deserializeBinaryFromReader(message: TranscribeStreamResponse, reader: jspb.BinaryReader): TranscribeStreamResponse;
}

export namespace TranscribeStreamResponse {
    export type AsObject = {
        transcriptionsList: Array<Transcription.AsObject>,
        time: number,
        pb_final: boolean,
        returnAudio: boolean,
        audio: Uint8Array | string,
        utteranceStart: boolean,
        audioUuid: string,
        endOfSpeechCandidate: boolean,
        turnDecision?: TurnDecision.AsObject,
        processingMetrics?: ProcessingMetrics.AsObject,
        config?: TranscribeRequestConfig.AsObject,
    }

    export enum OneofConfigCase {
        ONEOF_CONFIG_NOT_SET = 0,
        CONFIG = 8,
    }

}

export class TurnDecision extends jspb.Message { 
    getOutcome(): TurnDecision.Outcome;
    setOutcome(value: TurnDecision.Outcome): TurnDecision;
    getTurnDetector(): TurnDecision.TurnDetector;
    setTurnDetector(value: TurnDecision.TurnDetector): TurnDecision;

    hasEndOfTurnProbability(): boolean;
    clearEndOfTurnProbability(): void;
    getEndOfTurnProbability(): number | undefined;
    setEndOfTurnProbability(value: number): TurnDecision;

    hasEndOfTurnProbabilityThreshold(): boolean;
    clearEndOfTurnProbabilityThreshold(): void;
    getEndOfTurnProbabilityThreshold(): number | undefined;
    setEndOfTurnProbabilityThreshold(value: number): TurnDecision;
    getSilenceSeconds(): number;
    setSilenceSeconds(value: number): TurnDecision;

    serializeBinary(): Uint8Array;
    toObject(includeInstance?: boolean): TurnDecision.AsObject;
    static toObject(includeInstance: boolean, msg: TurnDecision): TurnDecision.AsObject;
    static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
    static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
    static serializeBinaryToWriter(message: TurnDecision, writer: jspb.BinaryWriter): void;
    static deserializeBinary(bytes: Uint8Array): TurnDecision;
    static deserializeBinaryFromReader(message: TurnDecision, reader: jspb.BinaryReader): TurnDecision;
}

export namespace TurnDecision {
    export type AsObject = {
        outcome: TurnDecision.Outcome,
        turnDetector: TurnDecision.TurnDetector,
        endOfTurnProbability?: number,
        endOfTurnProbabilityThreshold?: number,
        silenceSeconds: number,
    }

    export enum Outcome {
    OUTCOME_UNSPECIFIED = 0,
    OUTCOME_NOT_FINISHED = 1,
    OUTCOME_NO_VERDICT = 2,
    OUTCOME_DICTATION_GUARD = 3,
    OUTCOME_HOLD_UNCERTAIN = 4,
    OUTCOME_HOLD_MIN_DELAY = 5,
    OUTCOME_FINISHED = 6,
    OUTCOME_HOLD_ELAPSED = 7,
    OUTCOME_SILENCE_LIMIT = 8,
    OUTCOME_END_OF_SPEECH = 9,
    OUTCOME_MAX_UTTERANCE_DURATION = 10,
    OUTCOME_END_OF_STREAM = 11,
    }

    export enum TurnDetector {
    TURN_DETECTOR_UNSPECIFIED = 0,
    TURN_DETECTOR_CHAT_LLM = 1,
    TURN_DETECTOR_END_OF_UTTERANCE_LLM = 2,
    TURN_DETECTOR_ONDEWO_DE = 3,
    TURN_DETECTOR_ONDEWO_DE_FUSION = 4,
    TURN_DETECTOR_PIPECAT_SMART_TURN = 5,
    }

}

export class TranscribeFileRequest extends jspb.Message { 
    getAudioFile(): Uint8Array | string;
    getAudioFile_asU8(): Uint8Array;
    getAudioFile_asB64(): string;
    setAudioFile(value: Uint8Array | string): TranscribeFileRequest;

    hasConfig(): boolean;
    clearConfig(): void;
    getConfig(): TranscribeRequestConfig | undefined;
    setConfig(value?: TranscribeRequestConfig): TranscribeFileRequest;

    serializeBinary(): Uint8Array;
    toObject(includeInstance?: boolean): TranscribeFileRequest.AsObject;
    static toObject(includeInstance: boolean, msg: TranscribeFileRequest): TranscribeFileRequest.AsObject;
    static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
    static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
    static serializeBinaryToWriter(message: TranscribeFileRequest, writer: jspb.BinaryWriter): void;
    static deserializeBinary(bytes: Uint8Array): TranscribeFileRequest;
    static deserializeBinaryFromReader(message: TranscribeFileRequest, reader: jspb.BinaryReader): TranscribeFileRequest;
}

export namespace TranscribeFileRequest {
    export type AsObject = {
        audioFile: Uint8Array | string,
        config?: TranscribeRequestConfig.AsObject,
    }
}

export class TranscribeFileResponse extends jspb.Message { 
    clearTranscriptionsList(): void;
    getTranscriptionsList(): Array<Transcription>;
    setTranscriptionsList(value: Array<Transcription>): TranscribeFileResponse;
    addTranscriptions(value?: Transcription, index?: number): Transcription;
    getTime(): number;
    setTime(value: number): TranscribeFileResponse;
    getAudioUuid(): string;
    setAudioUuid(value: string): TranscribeFileResponse;

    hasProcessingMetrics(): boolean;
    clearProcessingMetrics(): void;
    getProcessingMetrics(): ProcessingMetrics | undefined;
    setProcessingMetrics(value?: ProcessingMetrics): TranscribeFileResponse;

    serializeBinary(): Uint8Array;
    toObject(includeInstance?: boolean): TranscribeFileResponse.AsObject;
    static toObject(includeInstance: boolean, msg: TranscribeFileResponse): TranscribeFileResponse.AsObject;
    static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
    static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
    static serializeBinaryToWriter(message: TranscribeFileResponse, writer: jspb.BinaryWriter): void;
    static deserializeBinary(bytes: Uint8Array): TranscribeFileResponse;
    static deserializeBinaryFromReader(message: TranscribeFileResponse, reader: jspb.BinaryReader): TranscribeFileResponse;
}

export namespace TranscribeFileResponse {
    export type AsObject = {
        transcriptionsList: Array<Transcription.AsObject>,
        time: number,
        audioUuid: string,
        processingMetrics?: ProcessingMetrics.AsObject,
    }
}

export class ProcessingMetrics extends jspb.Message { 
    clearStepsList(): void;
    getStepsList(): Array<ProcessingStep>;
    setStepsList(value: Array<ProcessingStep>): ProcessingMetrics;
    addSteps(value?: ProcessingStep, index?: number): ProcessingStep;
    getDroppedSteps(): number;
    setDroppedSteps(value: number): ProcessingMetrics;
    getAudioReceivedSeconds(): number;
    setAudioReceivedSeconds(value: number): ProcessingMetrics;
    getElapsedSeconds(): number;
    setElapsedSeconds(value: number): ProcessingMetrics;

    serializeBinary(): Uint8Array;
    toObject(includeInstance?: boolean): ProcessingMetrics.AsObject;
    static toObject(includeInstance: boolean, msg: ProcessingMetrics): ProcessingMetrics.AsObject;
    static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
    static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
    static serializeBinaryToWriter(message: ProcessingMetrics, writer: jspb.BinaryWriter): void;
    static deserializeBinary(bytes: Uint8Array): ProcessingMetrics;
    static deserializeBinaryFromReader(message: ProcessingMetrics, reader: jspb.BinaryReader): ProcessingMetrics;
}

export namespace ProcessingMetrics {
    export type AsObject = {
        stepsList: Array<ProcessingStep.AsObject>,
        droppedSteps: number,
        audioReceivedSeconds: number,
        elapsedSeconds: number,
    }
}

export class ProcessingStep extends jspb.Message { 
    getComponent(): string;
    setComponent(value: string): ProcessingStep;
    getStep(): string;
    setStep(value: string): ProcessingStep;
    getStreamTimeSeconds(): number;
    setStreamTimeSeconds(value: number): ProcessingStep;
    getStartSeconds(): number;
    setStartSeconds(value: number): ProcessingStep;
    getDurationMs(): number;
    setDurationMs(value: number): ProcessingStep;

    hasScore(): boolean;
    clearScore(): void;
    getScore(): number | undefined;
    setScore(value: number): ProcessingStep;

    hasThreshold(): boolean;
    clearThreshold(): void;
    getThreshold(): number | undefined;
    setThreshold(value: number): ProcessingStep;
    getDecision(): string;
    setDecision(value: string): ProcessingStep;

    getDetailsMap(): jspb.Map<string, string>;
    clearDetailsMap(): void;

    serializeBinary(): Uint8Array;
    toObject(includeInstance?: boolean): ProcessingStep.AsObject;
    static toObject(includeInstance: boolean, msg: ProcessingStep): ProcessingStep.AsObject;
    static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
    static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
    static serializeBinaryToWriter(message: ProcessingStep, writer: jspb.BinaryWriter): void;
    static deserializeBinary(bytes: Uint8Array): ProcessingStep;
    static deserializeBinaryFromReader(message: ProcessingStep, reader: jspb.BinaryReader): ProcessingStep;
}

export namespace ProcessingStep {
    export type AsObject = {
        component: string,
        step: string,
        streamTimeSeconds: number,
        startSeconds: number,
        durationMs: number,
        score?: number,
        threshold?: number,
        decision: string,

        detailsMap: Array<[string, string]>,
    }
}

export class S2tPipelineId extends jspb.Message { 
    getId(): string;
    setId(value: string): S2tPipelineId;

    serializeBinary(): Uint8Array;
    toObject(includeInstance?: boolean): S2tPipelineId.AsObject;
    static toObject(includeInstance: boolean, msg: S2tPipelineId): S2tPipelineId.AsObject;
    static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
    static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
    static serializeBinaryToWriter(message: S2tPipelineId, writer: jspb.BinaryWriter): void;
    static deserializeBinary(bytes: Uint8Array): S2tPipelineId;
    static deserializeBinaryFromReader(message: S2tPipelineId, reader: jspb.BinaryReader): S2tPipelineId;
}

export namespace S2tPipelineId {
    export type AsObject = {
        id: string,
    }
}

export class ListS2tPipelinesRequest extends jspb.Message { 
    clearLanguagesList(): void;
    getLanguagesList(): Array<string>;
    setLanguagesList(value: Array<string>): ListS2tPipelinesRequest;
    addLanguages(value: string, index?: number): string;
    clearPipelineOwnersList(): void;
    getPipelineOwnersList(): Array<string>;
    setPipelineOwnersList(value: Array<string>): ListS2tPipelinesRequest;
    addPipelineOwners(value: string, index?: number): string;
    clearDomainsList(): void;
    getDomainsList(): Array<string>;
    setDomainsList(value: Array<string>): ListS2tPipelinesRequest;
    addDomains(value: string, index?: number): string;
    getRegisteredOnly(): boolean;
    setRegisteredOnly(value: boolean): ListS2tPipelinesRequest;

    serializeBinary(): Uint8Array;
    toObject(includeInstance?: boolean): ListS2tPipelinesRequest.AsObject;
    static toObject(includeInstance: boolean, msg: ListS2tPipelinesRequest): ListS2tPipelinesRequest.AsObject;
    static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
    static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
    static serializeBinaryToWriter(message: ListS2tPipelinesRequest, writer: jspb.BinaryWriter): void;
    static deserializeBinary(bytes: Uint8Array): ListS2tPipelinesRequest;
    static deserializeBinaryFromReader(message: ListS2tPipelinesRequest, reader: jspb.BinaryReader): ListS2tPipelinesRequest;
}

export namespace ListS2tPipelinesRequest {
    export type AsObject = {
        languagesList: Array<string>,
        pipelineOwnersList: Array<string>,
        domainsList: Array<string>,
        registeredOnly: boolean,
    }
}

export class ListS2tPipelinesResponse extends jspb.Message { 
    clearPipelineConfigsList(): void;
    getPipelineConfigsList(): Array<Speech2TextConfig>;
    setPipelineConfigsList(value: Array<Speech2TextConfig>): ListS2tPipelinesResponse;
    addPipelineConfigs(value?: Speech2TextConfig, index?: number): Speech2TextConfig;

    serializeBinary(): Uint8Array;
    toObject(includeInstance?: boolean): ListS2tPipelinesResponse.AsObject;
    static toObject(includeInstance: boolean, msg: ListS2tPipelinesResponse): ListS2tPipelinesResponse.AsObject;
    static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
    static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
    static serializeBinaryToWriter(message: ListS2tPipelinesResponse, writer: jspb.BinaryWriter): void;
    static deserializeBinary(bytes: Uint8Array): ListS2tPipelinesResponse;
    static deserializeBinaryFromReader(message: ListS2tPipelinesResponse, reader: jspb.BinaryReader): ListS2tPipelinesResponse;
}

export namespace ListS2tPipelinesResponse {
    export type AsObject = {
        pipelineConfigsList: Array<Speech2TextConfig.AsObject>,
    }
}

export class ListS2tLanguagesRequest extends jspb.Message { 
    clearDomainsList(): void;
    getDomainsList(): Array<string>;
    setDomainsList(value: Array<string>): ListS2tLanguagesRequest;
    addDomains(value: string, index?: number): string;
    clearPipelineOwnersList(): void;
    getPipelineOwnersList(): Array<string>;
    setPipelineOwnersList(value: Array<string>): ListS2tLanguagesRequest;
    addPipelineOwners(value: string, index?: number): string;

    serializeBinary(): Uint8Array;
    toObject(includeInstance?: boolean): ListS2tLanguagesRequest.AsObject;
    static toObject(includeInstance: boolean, msg: ListS2tLanguagesRequest): ListS2tLanguagesRequest.AsObject;
    static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
    static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
    static serializeBinaryToWriter(message: ListS2tLanguagesRequest, writer: jspb.BinaryWriter): void;
    static deserializeBinary(bytes: Uint8Array): ListS2tLanguagesRequest;
    static deserializeBinaryFromReader(message: ListS2tLanguagesRequest, reader: jspb.BinaryReader): ListS2tLanguagesRequest;
}

export namespace ListS2tLanguagesRequest {
    export type AsObject = {
        domainsList: Array<string>,
        pipelineOwnersList: Array<string>,
    }
}

export class ListS2tLanguagesResponse extends jspb.Message { 
    clearLanguagesList(): void;
    getLanguagesList(): Array<string>;
    setLanguagesList(value: Array<string>): ListS2tLanguagesResponse;
    addLanguages(value: string, index?: number): string;

    serializeBinary(): Uint8Array;
    toObject(includeInstance?: boolean): ListS2tLanguagesResponse.AsObject;
    static toObject(includeInstance: boolean, msg: ListS2tLanguagesResponse): ListS2tLanguagesResponse.AsObject;
    static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
    static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
    static serializeBinaryToWriter(message: ListS2tLanguagesResponse, writer: jspb.BinaryWriter): void;
    static deserializeBinary(bytes: Uint8Array): ListS2tLanguagesResponse;
    static deserializeBinaryFromReader(message: ListS2tLanguagesResponse, reader: jspb.BinaryReader): ListS2tLanguagesResponse;
}

export namespace ListS2tLanguagesResponse {
    export type AsObject = {
        languagesList: Array<string>,
    }
}

export class ListS2tDomainsRequest extends jspb.Message { 
    clearLanguagesList(): void;
    getLanguagesList(): Array<string>;
    setLanguagesList(value: Array<string>): ListS2tDomainsRequest;
    addLanguages(value: string, index?: number): string;
    clearPipelineOwnersList(): void;
    getPipelineOwnersList(): Array<string>;
    setPipelineOwnersList(value: Array<string>): ListS2tDomainsRequest;
    addPipelineOwners(value: string, index?: number): string;

    serializeBinary(): Uint8Array;
    toObject(includeInstance?: boolean): ListS2tDomainsRequest.AsObject;
    static toObject(includeInstance: boolean, msg: ListS2tDomainsRequest): ListS2tDomainsRequest.AsObject;
    static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
    static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
    static serializeBinaryToWriter(message: ListS2tDomainsRequest, writer: jspb.BinaryWriter): void;
    static deserializeBinary(bytes: Uint8Array): ListS2tDomainsRequest;
    static deserializeBinaryFromReader(message: ListS2tDomainsRequest, reader: jspb.BinaryReader): ListS2tDomainsRequest;
}

export namespace ListS2tDomainsRequest {
    export type AsObject = {
        languagesList: Array<string>,
        pipelineOwnersList: Array<string>,
    }
}

export class ListS2tDomainsResponse extends jspb.Message { 
    clearDomainsList(): void;
    getDomainsList(): Array<string>;
    setDomainsList(value: Array<string>): ListS2tDomainsResponse;
    addDomains(value: string, index?: number): string;

    serializeBinary(): Uint8Array;
    toObject(includeInstance?: boolean): ListS2tDomainsResponse.AsObject;
    static toObject(includeInstance: boolean, msg: ListS2tDomainsResponse): ListS2tDomainsResponse.AsObject;
    static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
    static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
    static serializeBinaryToWriter(message: ListS2tDomainsResponse, writer: jspb.BinaryWriter): void;
    static deserializeBinary(bytes: Uint8Array): ListS2tDomainsResponse;
    static deserializeBinaryFromReader(message: ListS2tDomainsResponse, reader: jspb.BinaryReader): ListS2tDomainsResponse;
}

export namespace ListS2tDomainsResponse {
    export type AsObject = {
        domainsList: Array<string>,
    }
}

export class S2tGetServiceInfoResponse extends jspb.Message { 
    getVersion(): string;
    setVersion(value: string): S2tGetServiceInfoResponse;

    serializeBinary(): Uint8Array;
    toObject(includeInstance?: boolean): S2tGetServiceInfoResponse.AsObject;
    static toObject(includeInstance: boolean, msg: S2tGetServiceInfoResponse): S2tGetServiceInfoResponse.AsObject;
    static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
    static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
    static serializeBinaryToWriter(message: S2tGetServiceInfoResponse, writer: jspb.BinaryWriter): void;
    static deserializeBinary(bytes: Uint8Array): S2tGetServiceInfoResponse;
    static deserializeBinaryFromReader(message: S2tGetServiceInfoResponse, reader: jspb.BinaryReader): S2tGetServiceInfoResponse;
}

export namespace S2tGetServiceInfoResponse {
    export type AsObject = {
        version: string,
    }
}

export class Speech2TextConfig extends jspb.Message { 
    getId(): string;
    setId(value: string): Speech2TextConfig;

    hasDescription(): boolean;
    clearDescription(): void;
    getDescription(): S2tDescription | undefined;
    setDescription(value?: S2tDescription): Speech2TextConfig;
    getActive(): boolean;
    setActive(value: boolean): Speech2TextConfig;

    hasInference(): boolean;
    clearInference(): void;
    getInference(): S2tInference | undefined;
    setInference(value?: S2tInference): Speech2TextConfig;

    hasStreamingServer(): boolean;
    clearStreamingServer(): void;
    getStreamingServer(): StreamingServer | undefined;
    setStreamingServer(value?: StreamingServer): Speech2TextConfig;

    hasVoiceActivityDetection(): boolean;
    clearVoiceActivityDetection(): void;
    getVoiceActivityDetection(): VoiceActivityDetection | undefined;
    setVoiceActivityDetection(value?: VoiceActivityDetection): Speech2TextConfig;

    hasPostProcessing(): boolean;
    clearPostProcessing(): void;
    getPostProcessing(): PostProcessing | undefined;
    setPostProcessing(value?: PostProcessing): Speech2TextConfig;

    hasLogging(): boolean;
    clearLogging(): void;
    getLogging(): Logging | undefined;
    setLogging(value?: Logging): Speech2TextConfig;

    serializeBinary(): Uint8Array;
    toObject(includeInstance?: boolean): Speech2TextConfig.AsObject;
    static toObject(includeInstance: boolean, msg: Speech2TextConfig): Speech2TextConfig.AsObject;
    static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
    static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
    static serializeBinaryToWriter(message: Speech2TextConfig, writer: jspb.BinaryWriter): void;
    static deserializeBinary(bytes: Uint8Array): Speech2TextConfig;
    static deserializeBinaryFromReader(message: Speech2TextConfig, reader: jspb.BinaryReader): Speech2TextConfig;
}

export namespace Speech2TextConfig {
    export type AsObject = {
        id: string,
        description?: S2tDescription.AsObject,
        active: boolean,
        inference?: S2tInference.AsObject,
        streamingServer?: StreamingServer.AsObject,
        voiceActivityDetection?: VoiceActivityDetection.AsObject,
        postProcessing?: PostProcessing.AsObject,
        logging?: Logging.AsObject,
    }
}

export class S2tDescription extends jspb.Message { 
    getLanguage(): string;
    setLanguage(value: string): S2tDescription;
    getPipelineOwner(): string;
    setPipelineOwner(value: string): S2tDescription;
    getDomain(): string;
    setDomain(value: string): S2tDescription;
    getComments(): string;
    setComments(value: string): S2tDescription;

    serializeBinary(): Uint8Array;
    toObject(includeInstance?: boolean): S2tDescription.AsObject;
    static toObject(includeInstance: boolean, msg: S2tDescription): S2tDescription.AsObject;
    static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
    static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
    static serializeBinaryToWriter(message: S2tDescription, writer: jspb.BinaryWriter): void;
    static deserializeBinary(bytes: Uint8Array): S2tDescription;
    static deserializeBinaryFromReader(message: S2tDescription, reader: jspb.BinaryReader): S2tDescription;
}

export namespace S2tDescription {
    export type AsObject = {
        language: string,
        pipelineOwner: string,
        domain: string,
        comments: string,
    }
}

export class S2tInference extends jspb.Message { 

    hasAcousticModels(): boolean;
    clearAcousticModels(): void;
    getAcousticModels(): AcousticModels | undefined;
    setAcousticModels(value?: AcousticModels): S2tInference;

    hasLanguageModels(): boolean;
    clearLanguageModels(): void;
    getLanguageModels(): LanguageModels | undefined;
    setLanguageModels(value?: LanguageModels): S2tInference;
    getInferenceBackend(): InferenceBackend;
    setInferenceBackend(value: InferenceBackend): S2tInference;

    serializeBinary(): Uint8Array;
    toObject(includeInstance?: boolean): S2tInference.AsObject;
    static toObject(includeInstance: boolean, msg: S2tInference): S2tInference.AsObject;
    static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
    static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
    static serializeBinaryToWriter(message: S2tInference, writer: jspb.BinaryWriter): void;
    static deserializeBinary(bytes: Uint8Array): S2tInference;
    static deserializeBinaryFromReader(message: S2tInference, reader: jspb.BinaryReader): S2tInference;
}

export namespace S2tInference {
    export type AsObject = {
        acousticModels?: AcousticModels.AsObject,
        languageModels?: LanguageModels.AsObject,
        inferenceBackend: InferenceBackend,
    }
}

export class AcousticModels extends jspb.Message { 
    getType(): string;
    setType(value: string): AcousticModels;

    hasWav2vec(): boolean;
    clearWav2vec(): void;
    getWav2vec(): Wav2Vec | undefined;
    setWav2vec(value?: Wav2Vec): AcousticModels;

    hasWav2vecTriton(): boolean;
    clearWav2vecTriton(): void;
    getWav2vecTriton(): Wav2VecTriton | undefined;
    setWav2vecTriton(value?: Wav2VecTriton): AcousticModels;

    hasWhisper(): boolean;
    clearWhisper(): void;
    getWhisper(): Whisper | undefined;
    setWhisper(value?: Whisper): AcousticModels;

    hasWhisperTriton(): boolean;
    clearWhisperTriton(): void;
    getWhisperTriton(): WhisperTriton | undefined;
    setWhisperTriton(value?: WhisperTriton): AcousticModels;

    hasS2tCloudServiceAmazon(): boolean;
    clearS2tCloudServiceAmazon(): void;
    getS2tCloudServiceAmazon(): S2tCloudServiceAmazon | undefined;
    setS2tCloudServiceAmazon(value?: S2tCloudServiceAmazon): AcousticModels;

    hasS2tCloudServiceDeepgram(): boolean;
    clearS2tCloudServiceDeepgram(): void;
    getS2tCloudServiceDeepgram(): S2tCloudServiceDeepgram | undefined;
    setS2tCloudServiceDeepgram(value?: S2tCloudServiceDeepgram): AcousticModels;

    hasS2tCloudServiceGoogle(): boolean;
    clearS2tCloudServiceGoogle(): void;
    getS2tCloudServiceGoogle(): S2tCloudServiceGoogle | undefined;
    setS2tCloudServiceGoogle(value?: S2tCloudServiceGoogle): AcousticModels;

    hasS2tCloudServiceMicrosoft(): boolean;
    clearS2tCloudServiceMicrosoft(): void;
    getS2tCloudServiceMicrosoft(): S2tCloudServiceMicrosoft | undefined;
    setS2tCloudServiceMicrosoft(value?: S2tCloudServiceMicrosoft): AcousticModels;

    hasParakeet(): boolean;
    clearParakeet(): void;
    getParakeet(): Parakeet | undefined;
    setParakeet(value?: Parakeet): AcousticModels;

    hasNemotronStreaming(): boolean;
    clearNemotronStreaming(): void;
    getNemotronStreaming(): NemotronStreaming | undefined;
    setNemotronStreaming(value?: NemotronStreaming): AcousticModels;

    serializeBinary(): Uint8Array;
    toObject(includeInstance?: boolean): AcousticModels.AsObject;
    static toObject(includeInstance: boolean, msg: AcousticModels): AcousticModels.AsObject;
    static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
    static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
    static serializeBinaryToWriter(message: AcousticModels, writer: jspb.BinaryWriter): void;
    static deserializeBinary(bytes: Uint8Array): AcousticModels;
    static deserializeBinaryFromReader(message: AcousticModels, reader: jspb.BinaryReader): AcousticModels;
}

export namespace AcousticModels {
    export type AsObject = {
        type: string,
        wav2vec?: Wav2Vec.AsObject,
        wav2vecTriton?: Wav2VecTriton.AsObject,
        whisper?: Whisper.AsObject,
        whisperTriton?: WhisperTriton.AsObject,
        s2tCloudServiceAmazon?: S2tCloudServiceAmazon.AsObject,
        s2tCloudServiceDeepgram?: S2tCloudServiceDeepgram.AsObject,
        s2tCloudServiceGoogle?: S2tCloudServiceGoogle.AsObject,
        s2tCloudServiceMicrosoft?: S2tCloudServiceMicrosoft.AsObject,
        parakeet?: Parakeet.AsObject,
        nemotronStreaming?: NemotronStreaming.AsObject,
    }
}

export class S2tCloudServiceAmazon extends jspb.Message { 
    getLanguage(): string;
    setLanguage(value: string): S2tCloudServiceAmazon;
    getStreamingAvailable(): boolean;
    setStreamingAvailable(value: boolean): S2tCloudServiceAmazon;
    getEnablePartialResultsStabilization(): boolean;
    setEnablePartialResultsStabilization(value: boolean): S2tCloudServiceAmazon;
    getPartialResultsStability(): string;
    setPartialResultsStability(value: string): S2tCloudServiceAmazon;
    getLanguageModelName(): string;
    setLanguageModelName(value: string): S2tCloudServiceAmazon;
    getVocabularyName(): string;
    setVocabularyName(value: string): S2tCloudServiceAmazon;

    serializeBinary(): Uint8Array;
    toObject(includeInstance?: boolean): S2tCloudServiceAmazon.AsObject;
    static toObject(includeInstance: boolean, msg: S2tCloudServiceAmazon): S2tCloudServiceAmazon.AsObject;
    static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
    static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
    static serializeBinaryToWriter(message: S2tCloudServiceAmazon, writer: jspb.BinaryWriter): void;
    static deserializeBinary(bytes: Uint8Array): S2tCloudServiceAmazon;
    static deserializeBinaryFromReader(message: S2tCloudServiceAmazon, reader: jspb.BinaryReader): S2tCloudServiceAmazon;
}

export namespace S2tCloudServiceAmazon {
    export type AsObject = {
        language: string,
        streamingAvailable: boolean,
        enablePartialResultsStabilization: boolean,
        partialResultsStability: string,
        languageModelName: string,
        vocabularyName: string,
    }
}

export class S2tCloudServiceDeepgram extends jspb.Message { 
    getModelName(): string;
    setModelName(value: string): S2tCloudServiceDeepgram;
    getLanguage(): string;
    setLanguage(value: string): S2tCloudServiceDeepgram;
    getPunctuate(): boolean;
    setPunctuate(value: boolean): S2tCloudServiceDeepgram;
    getSmartFormat(): boolean;
    setSmartFormat(value: boolean): S2tCloudServiceDeepgram;
    getNumerals(): boolean;
    setNumerals(value: boolean): S2tCloudServiceDeepgram;
    getMeasurements(): boolean;
    setMeasurements(value: boolean): S2tCloudServiceDeepgram;
    getDictation(): boolean;
    setDictation(value: boolean): S2tCloudServiceDeepgram;

    serializeBinary(): Uint8Array;
    toObject(includeInstance?: boolean): S2tCloudServiceDeepgram.AsObject;
    static toObject(includeInstance: boolean, msg: S2tCloudServiceDeepgram): S2tCloudServiceDeepgram.AsObject;
    static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
    static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
    static serializeBinaryToWriter(message: S2tCloudServiceDeepgram, writer: jspb.BinaryWriter): void;
    static deserializeBinary(bytes: Uint8Array): S2tCloudServiceDeepgram;
    static deserializeBinaryFromReader(message: S2tCloudServiceDeepgram, reader: jspb.BinaryReader): S2tCloudServiceDeepgram;
}

export namespace S2tCloudServiceDeepgram {
    export type AsObject = {
        modelName: string,
        language: string,
        punctuate: boolean,
        smartFormat: boolean,
        numerals: boolean,
        measurements: boolean,
        dictation: boolean,
    }
}

export class S2tCloudServiceGoogle extends jspb.Message { 
    getModelName(): string;
    setModelName(value: string): S2tCloudServiceGoogle;
    getLanguage(): string;
    setLanguage(value: string): S2tCloudServiceGoogle;
    getEnableAutomaticPunctuation(): boolean;
    setEnableAutomaticPunctuation(value: boolean): S2tCloudServiceGoogle;
    getEnableWordTimeOffsets(): boolean;
    setEnableWordTimeOffsets(value: boolean): S2tCloudServiceGoogle;
    getEnableWordConfidence(): boolean;
    setEnableWordConfidence(value: boolean): S2tCloudServiceGoogle;
    getTranscriptNormalization(): boolean;
    setTranscriptNormalization(value: boolean): S2tCloudServiceGoogle;
    getMaxAlternatives(): number;
    setMaxAlternatives(value: number): S2tCloudServiceGoogle;

    serializeBinary(): Uint8Array;
    toObject(includeInstance?: boolean): S2tCloudServiceGoogle.AsObject;
    static toObject(includeInstance: boolean, msg: S2tCloudServiceGoogle): S2tCloudServiceGoogle.AsObject;
    static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
    static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
    static serializeBinaryToWriter(message: S2tCloudServiceGoogle, writer: jspb.BinaryWriter): void;
    static deserializeBinary(bytes: Uint8Array): S2tCloudServiceGoogle;
    static deserializeBinaryFromReader(message: S2tCloudServiceGoogle, reader: jspb.BinaryReader): S2tCloudServiceGoogle;
}

export namespace S2tCloudServiceGoogle {
    export type AsObject = {
        modelName: string,
        language: string,
        enableAutomaticPunctuation: boolean,
        enableWordTimeOffsets: boolean,
        enableWordConfidence: boolean,
        transcriptNormalization: boolean,
        maxAlternatives: number,
    }
}

export class S2tCloudServiceMicrosoft extends jspb.Message { 
    getLanguage(): string;
    setLanguage(value: string): S2tCloudServiceMicrosoft;
    getUseFastTranscriptionApi(): boolean;
    setUseFastTranscriptionApi(value: boolean): S2tCloudServiceMicrosoft;
    getUseDetailedOutputFormat(): boolean;
    setUseDetailedOutputFormat(value: boolean): S2tCloudServiceMicrosoft;

    serializeBinary(): Uint8Array;
    toObject(includeInstance?: boolean): S2tCloudServiceMicrosoft.AsObject;
    static toObject(includeInstance: boolean, msg: S2tCloudServiceMicrosoft): S2tCloudServiceMicrosoft.AsObject;
    static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
    static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
    static serializeBinaryToWriter(message: S2tCloudServiceMicrosoft, writer: jspb.BinaryWriter): void;
    static deserializeBinary(bytes: Uint8Array): S2tCloudServiceMicrosoft;
    static deserializeBinaryFromReader(message: S2tCloudServiceMicrosoft, reader: jspb.BinaryReader): S2tCloudServiceMicrosoft;
}

export namespace S2tCloudServiceMicrosoft {
    export type AsObject = {
        language: string,
        useFastTranscriptionApi: boolean,
        useDetailedOutputFormat: boolean,
    }
}

export class Whisper extends jspb.Message { 
    getModelPath(): string;
    setModelPath(value: string): Whisper;
    getUseGpu(): boolean;
    setUseGpu(value: boolean): Whisper;
    getLanguage(): string;
    setLanguage(value: string): Whisper;
    getTask(): string;
    setTask(value: string): Whisper;

    serializeBinary(): Uint8Array;
    toObject(includeInstance?: boolean): Whisper.AsObject;
    static toObject(includeInstance: boolean, msg: Whisper): Whisper.AsObject;
    static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
    static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
    static serializeBinaryToWriter(message: Whisper, writer: jspb.BinaryWriter): void;
    static deserializeBinary(bytes: Uint8Array): Whisper;
    static deserializeBinaryFromReader(message: Whisper, reader: jspb.BinaryReader): Whisper;
}

export namespace Whisper {
    export type AsObject = {
        modelPath: string,
        useGpu: boolean,
        language: string,
        task: string,
    }
}

export class WhisperTriton extends jspb.Message { 
    getProcessorPath(): string;
    setProcessorPath(value: string): WhisperTriton;
    getTritonModelName(): string;
    setTritonModelName(value: string): WhisperTriton;
    getTritonModelVersion(): string;
    setTritonModelVersion(value: string): WhisperTriton;
    getCheckStatusTimeout(): number;
    setCheckStatusTimeout(value: number): WhisperTriton;
    getLanguage(): string;
    setLanguage(value: string): WhisperTriton;
    getTask(): string;
    setTask(value: string): WhisperTriton;
    getTritonServerHost(): string;
    setTritonServerHost(value: string): WhisperTriton;
    getTritonServerPort(): number;
    setTritonServerPort(value: number): WhisperTriton;

    serializeBinary(): Uint8Array;
    toObject(includeInstance?: boolean): WhisperTriton.AsObject;
    static toObject(includeInstance: boolean, msg: WhisperTriton): WhisperTriton.AsObject;
    static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
    static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
    static serializeBinaryToWriter(message: WhisperTriton, writer: jspb.BinaryWriter): void;
    static deserializeBinary(bytes: Uint8Array): WhisperTriton;
    static deserializeBinaryFromReader(message: WhisperTriton, reader: jspb.BinaryReader): WhisperTriton;
}

export namespace WhisperTriton {
    export type AsObject = {
        processorPath: string,
        tritonModelName: string,
        tritonModelVersion: string,
        checkStatusTimeout: number,
        language: string,
        task: string,
        tritonServerHost: string,
        tritonServerPort: number,
    }
}

export class Wav2Vec extends jspb.Message { 
    getModelPath(): string;
    setModelPath(value: string): Wav2Vec;
    getUseGpu(): boolean;
    setUseGpu(value: boolean): Wav2Vec;

    serializeBinary(): Uint8Array;
    toObject(includeInstance?: boolean): Wav2Vec.AsObject;
    static toObject(includeInstance: boolean, msg: Wav2Vec): Wav2Vec.AsObject;
    static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
    static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
    static serializeBinaryToWriter(message: Wav2Vec, writer: jspb.BinaryWriter): void;
    static deserializeBinary(bytes: Uint8Array): Wav2Vec;
    static deserializeBinaryFromReader(message: Wav2Vec, reader: jspb.BinaryReader): Wav2Vec;
}

export namespace Wav2Vec {
    export type AsObject = {
        modelPath: string,
        useGpu: boolean,
    }
}

export class Wav2VecTriton extends jspb.Message { 
    getProcessorPath(): string;
    setProcessorPath(value: string): Wav2VecTriton;
    getTritonModelName(): string;
    setTritonModelName(value: string): Wav2VecTriton;
    getTritonModelVersion(): string;
    setTritonModelVersion(value: string): Wav2VecTriton;
    getCheckStatusTimeout(): number;
    setCheckStatusTimeout(value: number): Wav2VecTriton;
    getTritonServerHost(): string;
    setTritonServerHost(value: string): Wav2VecTriton;
    getTritonServerPort(): number;
    setTritonServerPort(value: number): Wav2VecTriton;

    serializeBinary(): Uint8Array;
    toObject(includeInstance?: boolean): Wav2VecTriton.AsObject;
    static toObject(includeInstance: boolean, msg: Wav2VecTriton): Wav2VecTriton.AsObject;
    static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
    static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
    static serializeBinaryToWriter(message: Wav2VecTriton, writer: jspb.BinaryWriter): void;
    static deserializeBinary(bytes: Uint8Array): Wav2VecTriton;
    static deserializeBinaryFromReader(message: Wav2VecTriton, reader: jspb.BinaryReader): Wav2VecTriton;
}

export namespace Wav2VecTriton {
    export type AsObject = {
        processorPath: string,
        tritonModelName: string,
        tritonModelVersion: string,
        checkStatusTimeout: number,
        tritonServerHost: string,
        tritonServerPort: number,
    }
}

export class Parakeet extends jspb.Message { 
    getTritonModelName(): string;
    setTritonModelName(value: string): Parakeet;
    getTritonModelVersion(): string;
    setTritonModelVersion(value: string): Parakeet;
    getCheckStatusTimeout(): number;
    setCheckStatusTimeout(value: number): Parakeet;
    getTritonServerHost(): string;
    setTritonServerHost(value: string): Parakeet;
    getTritonServerPort(): number;
    setTritonServerPort(value: number): Parakeet;

    serializeBinary(): Uint8Array;
    toObject(includeInstance?: boolean): Parakeet.AsObject;
    static toObject(includeInstance: boolean, msg: Parakeet): Parakeet.AsObject;
    static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
    static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
    static serializeBinaryToWriter(message: Parakeet, writer: jspb.BinaryWriter): void;
    static deserializeBinary(bytes: Uint8Array): Parakeet;
    static deserializeBinaryFromReader(message: Parakeet, reader: jspb.BinaryReader): Parakeet;
}

export namespace Parakeet {
    export type AsObject = {
        tritonModelName: string,
        tritonModelVersion: string,
        checkStatusTimeout: number,
        tritonServerHost: string,
        tritonServerPort: number,
    }
}

export class NemotronStreaming extends jspb.Message { 
    getTritonModelName(): string;
    setTritonModelName(value: string): NemotronStreaming;

    hasTritonModelVersion(): boolean;
    clearTritonModelVersion(): void;
    getTritonModelVersion(): string | undefined;
    setTritonModelVersion(value: string): NemotronStreaming;
    getOfflineTritonModelName(): string;
    setOfflineTritonModelName(value: string): NemotronStreaming;

    hasOfflineTritonModelVersion(): boolean;
    clearOfflineTritonModelVersion(): void;
    getOfflineTritonModelVersion(): string | undefined;
    setOfflineTritonModelVersion(value: string): NemotronStreaming;

    hasCheckStatusTimeout(): boolean;
    clearCheckStatusTimeout(): void;
    getCheckStatusTimeout(): number | undefined;
    setCheckStatusTimeout(value: number): NemotronStreaming;
    getTritonServerHost(): string;
    setTritonServerHost(value: string): NemotronStreaming;

    hasTritonServerPort(): boolean;
    clearTritonServerPort(): void;
    getTritonServerPort(): number | undefined;
    setTritonServerPort(value: number): NemotronStreaming;

    hasLanguage(): boolean;
    clearLanguage(): void;
    getLanguage(): string | undefined;
    setLanguage(value: string): NemotronStreaming;

    hasLookahead(): boolean;
    clearLookahead(): void;
    getLookahead(): number | undefined;
    setLookahead(value: number): NemotronStreaming;

    hasWordTiming(): boolean;
    clearWordTiming(): void;
    getWordTiming(): string | undefined;
    setWordTiming(value: string): NemotronStreaming;
    getFinalFromOffline(): boolean;
    setFinalFromOffline(value: boolean): NemotronStreaming;
    getApplyTranscribeNotFinalPeriod(): boolean;
    setApplyTranscribeNotFinalPeriod(value: boolean): NemotronStreaming;

    hasRequestTimeoutSeconds(): boolean;
    clearRequestTimeoutSeconds(): void;
    getRequestTimeoutSeconds(): number | undefined;
    setRequestTimeoutSeconds(value: number): NemotronStreaming;

    serializeBinary(): Uint8Array;
    toObject(includeInstance?: boolean): NemotronStreaming.AsObject;
    static toObject(includeInstance: boolean, msg: NemotronStreaming): NemotronStreaming.AsObject;
    static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
    static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
    static serializeBinaryToWriter(message: NemotronStreaming, writer: jspb.BinaryWriter): void;
    static deserializeBinary(bytes: Uint8Array): NemotronStreaming;
    static deserializeBinaryFromReader(message: NemotronStreaming, reader: jspb.BinaryReader): NemotronStreaming;
}

export namespace NemotronStreaming {
    export type AsObject = {
        tritonModelName: string,
        tritonModelVersion?: string,
        offlineTritonModelName: string,
        offlineTritonModelVersion?: string,
        checkStatusTimeout?: number,
        tritonServerHost: string,
        tritonServerPort?: number,
        language?: string,
        lookahead?: number,
        wordTiming?: string,
        finalFromOffline: boolean,
        applyTranscribeNotFinalPeriod: boolean,
        requestTimeoutSeconds?: number,
    }
}

export class PtFiles extends jspb.Message { 
    getPath(): string;
    setPath(value: string): PtFiles;
    getStep(): string;
    setStep(value: string): PtFiles;

    serializeBinary(): Uint8Array;
    toObject(includeInstance?: boolean): PtFiles.AsObject;
    static toObject(includeInstance: boolean, msg: PtFiles): PtFiles.AsObject;
    static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
    static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
    static serializeBinaryToWriter(message: PtFiles, writer: jspb.BinaryWriter): void;
    static deserializeBinary(bytes: Uint8Array): PtFiles;
    static deserializeBinaryFromReader(message: PtFiles, reader: jspb.BinaryReader): PtFiles;
}

export namespace PtFiles {
    export type AsObject = {
        path: string,
        step: string,
    }
}

export class CkptFile extends jspb.Message { 
    getPath(): string;
    setPath(value: string): CkptFile;

    serializeBinary(): Uint8Array;
    toObject(includeInstance?: boolean): CkptFile.AsObject;
    static toObject(includeInstance: boolean, msg: CkptFile): CkptFile.AsObject;
    static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
    static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
    static serializeBinaryToWriter(message: CkptFile, writer: jspb.BinaryWriter): void;
    static deserializeBinary(bytes: Uint8Array): CkptFile;
    static deserializeBinaryFromReader(message: CkptFile, reader: jspb.BinaryReader): CkptFile;
}

export namespace CkptFile {
    export type AsObject = {
        path: string,
    }
}

export class LanguageModels extends jspb.Message { 
    getPath(): string;
    setPath(value: string): LanguageModels;
    getBeamSize(): number;
    setBeamSize(value: number): LanguageModels;
    getDefaultLm(): string;
    setDefaultLm(value: string): LanguageModels;
    getBeamSearchScorerAlpha(): number;
    setBeamSearchScorerAlpha(value: number): LanguageModels;
    getBeamSearchScorerBeta(): number;
    setBeamSearchScorerBeta(value: number): LanguageModels;

    serializeBinary(): Uint8Array;
    toObject(includeInstance?: boolean): LanguageModels.AsObject;
    static toObject(includeInstance: boolean, msg: LanguageModels): LanguageModels.AsObject;
    static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
    static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
    static serializeBinaryToWriter(message: LanguageModels, writer: jspb.BinaryWriter): void;
    static deserializeBinary(bytes: Uint8Array): LanguageModels;
    static deserializeBinaryFromReader(message: LanguageModels, reader: jspb.BinaryReader): LanguageModels;
}

export namespace LanguageModels {
    export type AsObject = {
        path: string,
        beamSize: number,
        defaultLm: string,
        beamSearchScorerAlpha: number,
        beamSearchScorerBeta: number,
    }
}

export class StreamingServer extends jspb.Message { 
    getHost(): string;
    setHost(value: string): StreamingServer;
    getPort(): number;
    setPort(value: number): StreamingServer;
    getOutputStyle(): string;
    setOutputStyle(value: string): StreamingServer;

    hasStreamingSpeechRecognition(): boolean;
    clearStreamingSpeechRecognition(): void;
    getStreamingSpeechRecognition(): StreamingSpeechRecognition | undefined;
    setStreamingSpeechRecognition(value?: StreamingSpeechRecognition): StreamingServer;

    serializeBinary(): Uint8Array;
    toObject(includeInstance?: boolean): StreamingServer.AsObject;
    static toObject(includeInstance: boolean, msg: StreamingServer): StreamingServer.AsObject;
    static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
    static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
    static serializeBinaryToWriter(message: StreamingServer, writer: jspb.BinaryWriter): void;
    static deserializeBinary(bytes: Uint8Array): StreamingServer;
    static deserializeBinaryFromReader(message: StreamingServer, reader: jspb.BinaryReader): StreamingServer;
}

export namespace StreamingServer {
    export type AsObject = {
        host: string,
        port: number,
        outputStyle: string,
        streamingSpeechRecognition?: StreamingSpeechRecognition.AsObject,
    }
}

export class StreamingSpeechRecognition extends jspb.Message { 

    hasTranscribeNotFinal(): boolean;
    clearTranscribeNotFinal(): void;
    getTranscribeNotFinal(): boolean | undefined;
    setTranscribeNotFinal(value: boolean): StreamingSpeechRecognition;
    getDecodingMethod(): string;
    setDecodingMethod(value: string): StreamingSpeechRecognition;
    getSamplingRate(): number;
    setSamplingRate(value: number): StreamingSpeechRecognition;
    getMinAudioChunkSize(): number;
    setMinAudioChunkSize(value: number): StreamingSpeechRecognition;
    getNextChunkTimeout(): number;
    setNextChunkTimeout(value: number): StreamingSpeechRecognition;

    hasTurnDetection(): boolean;
    clearTurnDetection(): void;
    getTurnDetection(): TurnDetectionOptions | undefined;
    setTurnDetection(value?: TurnDetectionOptions): StreamingSpeechRecognition;

    hasTranscribeNotFinalPeriodSeconds(): boolean;
    clearTranscribeNotFinalPeriodSeconds(): void;
    getTranscribeNotFinalPeriodSeconds(): number | undefined;
    setTranscribeNotFinalPeriodSeconds(value: number): StreamingSpeechRecognition;

    serializeBinary(): Uint8Array;
    toObject(includeInstance?: boolean): StreamingSpeechRecognition.AsObject;
    static toObject(includeInstance: boolean, msg: StreamingSpeechRecognition): StreamingSpeechRecognition.AsObject;
    static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
    static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
    static serializeBinaryToWriter(message: StreamingSpeechRecognition, writer: jspb.BinaryWriter): void;
    static deserializeBinary(bytes: Uint8Array): StreamingSpeechRecognition;
    static deserializeBinaryFromReader(message: StreamingSpeechRecognition, reader: jspb.BinaryReader): StreamingSpeechRecognition;
}

export namespace StreamingSpeechRecognition {
    export type AsObject = {
        transcribeNotFinal?: boolean,
        decodingMethod: string,
        samplingRate: number,
        minAudioChunkSize: number,
        nextChunkTimeout: number,
        turnDetection?: TurnDetectionOptions.AsObject,
        transcribeNotFinalPeriodSeconds?: number,
    }
}

export class TurnDetectionOptions extends jspb.Message { 

    hasActive(): boolean;
    clearActive(): void;
    getActive(): boolean | undefined;
    setActive(value: boolean): TurnDetectionOptions;

    hasFullUtteranceDeployment(): boolean;
    clearFullUtteranceDeployment(): void;
    getFullUtteranceDeployment(): boolean | undefined;
    setFullUtteranceDeployment(value: boolean): TurnDetectionOptions;

    hasTurnDetectionSystemPrompt(): boolean;
    clearTurnDetectionSystemPrompt(): void;
    getTurnDetectionSystemPrompt(): string | undefined;
    setTurnDetectionSystemPrompt(value: string): TurnDetectionOptions;

    hasTurnDetectionUserPrompt(): boolean;
    clearTurnDetectionUserPrompt(): void;
    getTurnDetectionUserPrompt(): string | undefined;
    setTurnDetectionUserPrompt(value: string): TurnDetectionOptions;

    hasTurnDetectionLlmOpenaiOptions(): boolean;
    clearTurnDetectionLlmOpenaiOptions(): void;
    getTurnDetectionLlmOpenaiOptions(): OpenaiLlmOptions | undefined;
    setTurnDetectionLlmOpenaiOptions(value?: OpenaiLlmOptions): TurnDetectionOptions;

    hasIncompleteMaxSilenceSeconds(): boolean;
    clearIncompleteMaxSilenceSeconds(): void;
    getIncompleteMaxSilenceSeconds(): number | undefined;
    setIncompleteMaxSilenceSeconds(value: number): TurnDetectionOptions;

    hasTurnDetectionConversationContext(): boolean;
    clearTurnDetectionConversationContext(): void;
    getTurnDetectionConversationContext(): TurnDetectionConversationContext | undefined;
    setTurnDetectionConversationContext(value?: TurnDetectionConversationContext): TurnDetectionOptions;

    hasTurnDetectionChatLlmOptions(): boolean;
    clearTurnDetectionChatLlmOptions(): void;
    getTurnDetectionChatLlmOptions(): TurnDetectionChatLlmOptions | undefined;
    setTurnDetectionChatLlmOptions(value?: TurnDetectionChatLlmOptions): TurnDetectionOptions;

    hasTurnDetectionEndOfUtteranceLlmOptions(): boolean;
    clearTurnDetectionEndOfUtteranceLlmOptions(): void;
    getTurnDetectionEndOfUtteranceLlmOptions(): TurnDetectionEndOfUtteranceLlmOptions | undefined;
    setTurnDetectionEndOfUtteranceLlmOptions(value?: TurnDetectionEndOfUtteranceLlmOptions): TurnDetectionOptions;

    hasTurnDetectionOndewoDeOptions(): boolean;
    clearTurnDetectionOndewoDeOptions(): void;
    getTurnDetectionOndewoDeOptions(): TurnDetectionOndewoDeOptions | undefined;
    setTurnDetectionOndewoDeOptions(value?: TurnDetectionOndewoDeOptions): TurnDetectionOptions;

    hasTurnDetectionOndewoDeFusionOptions(): boolean;
    clearTurnDetectionOndewoDeFusionOptions(): void;
    getTurnDetectionOndewoDeFusionOptions(): TurnDetectionOndewoDeFusionOptions | undefined;
    setTurnDetectionOndewoDeFusionOptions(value?: TurnDetectionOndewoDeFusionOptions): TurnDetectionOptions;

    hasTurnDetectionPipecatSmartTurnOptions(): boolean;
    clearTurnDetectionPipecatSmartTurnOptions(): void;
    getTurnDetectionPipecatSmartTurnOptions(): TurnDetectionPipecatSmartTurnOptions | undefined;
    setTurnDetectionPipecatSmartTurnOptions(value?: TurnDetectionPipecatSmartTurnOptions): TurnDetectionOptions;

    getOneofTurnDetectorCase(): TurnDetectionOptions.OneofTurnDetectorCase;

    serializeBinary(): Uint8Array;
    toObject(includeInstance?: boolean): TurnDetectionOptions.AsObject;
    static toObject(includeInstance: boolean, msg: TurnDetectionOptions): TurnDetectionOptions.AsObject;
    static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
    static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
    static serializeBinaryToWriter(message: TurnDetectionOptions, writer: jspb.BinaryWriter): void;
    static deserializeBinary(bytes: Uint8Array): TurnDetectionOptions;
    static deserializeBinaryFromReader(message: TurnDetectionOptions, reader: jspb.BinaryReader): TurnDetectionOptions;
}

export namespace TurnDetectionOptions {
    export type AsObject = {
        active?: boolean,
        fullUtteranceDeployment?: boolean,
        turnDetectionSystemPrompt?: string,
        turnDetectionUserPrompt?: string,
        turnDetectionLlmOpenaiOptions?: OpenaiLlmOptions.AsObject,
        incompleteMaxSilenceSeconds?: number,
        turnDetectionConversationContext?: TurnDetectionConversationContext.AsObject,
        turnDetectionChatLlmOptions?: TurnDetectionChatLlmOptions.AsObject,
        turnDetectionEndOfUtteranceLlmOptions?: TurnDetectionEndOfUtteranceLlmOptions.AsObject,
        turnDetectionOndewoDeOptions?: TurnDetectionOndewoDeOptions.AsObject,
        turnDetectionOndewoDeFusionOptions?: TurnDetectionOndewoDeFusionOptions.AsObject,
        turnDetectionPipecatSmartTurnOptions?: TurnDetectionPipecatSmartTurnOptions.AsObject,
    }

    export enum OneofTurnDetectorCase {
        ONEOF_TURN_DETECTOR_NOT_SET = 0,
        TURN_DETECTION_CHAT_LLM_OPTIONS = 8,
        TURN_DETECTION_END_OF_UTTERANCE_LLM_OPTIONS = 9,
        TURN_DETECTION_ONDEWO_DE_OPTIONS = 10,
        TURN_DETECTION_ONDEWO_DE_FUSION_OPTIONS = 11,
        TURN_DETECTION_PIPECAT_SMART_TURN_OPTIONS = 12,
    }

}

export class TurnDetectionChatLlmOptions extends jspb.Message { 

    hasOpenaiLlmOptions(): boolean;
    clearOpenaiLlmOptions(): void;
    getOpenaiLlmOptions(): OpenaiLlmOptions | undefined;
    setOpenaiLlmOptions(value?: OpenaiLlmOptions): TurnDetectionChatLlmOptions;

    hasSystemPrompt(): boolean;
    clearSystemPrompt(): void;
    getSystemPrompt(): string | undefined;
    setSystemPrompt(value: string): TurnDetectionChatLlmOptions;

    hasUserPrompt(): boolean;
    clearUserPrompt(): void;
    getUserPrompt(): string | undefined;
    setUserPrompt(value: string): TurnDetectionChatLlmOptions;

    serializeBinary(): Uint8Array;
    toObject(includeInstance?: boolean): TurnDetectionChatLlmOptions.AsObject;
    static toObject(includeInstance: boolean, msg: TurnDetectionChatLlmOptions): TurnDetectionChatLlmOptions.AsObject;
    static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
    static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
    static serializeBinaryToWriter(message: TurnDetectionChatLlmOptions, writer: jspb.BinaryWriter): void;
    static deserializeBinary(bytes: Uint8Array): TurnDetectionChatLlmOptions;
    static deserializeBinaryFromReader(message: TurnDetectionChatLlmOptions, reader: jspb.BinaryReader): TurnDetectionChatLlmOptions;
}

export namespace TurnDetectionChatLlmOptions {
    export type AsObject = {
        openaiLlmOptions?: OpenaiLlmOptions.AsObject,
        systemPrompt?: string,
        userPrompt?: string,
    }
}

export class TurnDetectionEndOfUtteranceLlmOptions extends jspb.Message { 

    hasOpenaiLlmOptions(): boolean;
    clearOpenaiLlmOptions(): void;
    getOpenaiLlmOptions(): OpenaiLlmOptions | undefined;
    setOpenaiLlmOptions(value?: OpenaiLlmOptions): TurnDetectionEndOfUtteranceLlmOptions;

    hasEndOfTurnProbabilityThreshold(): boolean;
    clearEndOfTurnProbabilityThreshold(): void;
    getEndOfTurnProbabilityThreshold(): number | undefined;
    setEndOfTurnProbabilityThreshold(value: number): TurnDetectionEndOfUtteranceLlmOptions;

    hasTurnDetectionHoldBands(): boolean;
    clearTurnDetectionHoldBands(): void;
    getTurnDetectionHoldBands(): TurnDetectionHoldBands | undefined;
    setTurnDetectionHoldBands(value?: TurnDetectionHoldBands): TurnDetectionEndOfUtteranceLlmOptions;

    hasUncertainMinWords(): boolean;
    clearUncertainMinWords(): void;
    getUncertainMinWords(): number | undefined;
    setUncertainMinWords(value: number): TurnDetectionEndOfUtteranceLlmOptions;

    hasExactProbability(): boolean;
    clearExactProbability(): void;
    getExactProbability(): boolean | undefined;
    setExactProbability(value: boolean): TurnDetectionEndOfUtteranceLlmOptions;

    serializeBinary(): Uint8Array;
    toObject(includeInstance?: boolean): TurnDetectionEndOfUtteranceLlmOptions.AsObject;
    static toObject(includeInstance: boolean, msg: TurnDetectionEndOfUtteranceLlmOptions): TurnDetectionEndOfUtteranceLlmOptions.AsObject;
    static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
    static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
    static serializeBinaryToWriter(message: TurnDetectionEndOfUtteranceLlmOptions, writer: jspb.BinaryWriter): void;
    static deserializeBinary(bytes: Uint8Array): TurnDetectionEndOfUtteranceLlmOptions;
    static deserializeBinaryFromReader(message: TurnDetectionEndOfUtteranceLlmOptions, reader: jspb.BinaryReader): TurnDetectionEndOfUtteranceLlmOptions;
}

export namespace TurnDetectionEndOfUtteranceLlmOptions {
    export type AsObject = {
        openaiLlmOptions?: OpenaiLlmOptions.AsObject,
        endOfTurnProbabilityThreshold?: number,
        turnDetectionHoldBands?: TurnDetectionHoldBands.AsObject,
        uncertainMinWords?: number,
        exactProbability?: boolean,
    }
}

export class TurnDetectionOndewoDeOptions extends jspb.Message { 

    hasOpenaiLlmOptions(): boolean;
    clearOpenaiLlmOptions(): void;
    getOpenaiLlmOptions(): OpenaiLlmOptions | undefined;
    setOpenaiLlmOptions(value?: OpenaiLlmOptions): TurnDetectionOndewoDeOptions;

    hasEndOfTurnProbabilityThreshold(): boolean;
    clearEndOfTurnProbabilityThreshold(): void;
    getEndOfTurnProbabilityThreshold(): number | undefined;
    setEndOfTurnProbabilityThreshold(value: number): TurnDetectionOndewoDeOptions;

    serializeBinary(): Uint8Array;
    toObject(includeInstance?: boolean): TurnDetectionOndewoDeOptions.AsObject;
    static toObject(includeInstance: boolean, msg: TurnDetectionOndewoDeOptions): TurnDetectionOndewoDeOptions.AsObject;
    static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
    static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
    static serializeBinaryToWriter(message: TurnDetectionOndewoDeOptions, writer: jspb.BinaryWriter): void;
    static deserializeBinary(bytes: Uint8Array): TurnDetectionOndewoDeOptions;
    static deserializeBinaryFromReader(message: TurnDetectionOndewoDeOptions, reader: jspb.BinaryReader): TurnDetectionOndewoDeOptions;
}

export namespace TurnDetectionOndewoDeOptions {
    export type AsObject = {
        openaiLlmOptions?: OpenaiLlmOptions.AsObject,
        endOfTurnProbabilityThreshold?: number,
    }
}

export class TurnDetectionOndewoDeFusionOptions extends jspb.Message { 

    hasOpenaiLlmOptions(): boolean;
    clearOpenaiLlmOptions(): void;
    getOpenaiLlmOptions(): OpenaiLlmOptions | undefined;
    setOpenaiLlmOptions(value?: OpenaiLlmOptions): TurnDetectionOndewoDeFusionOptions;

    hasEndOfTurnProbabilityThreshold(): boolean;
    clearEndOfTurnProbabilityThreshold(): void;
    getEndOfTurnProbabilityThreshold(): number | undefined;
    setEndOfTurnProbabilityThreshold(value: number): TurnDetectionOndewoDeFusionOptions;

    serializeBinary(): Uint8Array;
    toObject(includeInstance?: boolean): TurnDetectionOndewoDeFusionOptions.AsObject;
    static toObject(includeInstance: boolean, msg: TurnDetectionOndewoDeFusionOptions): TurnDetectionOndewoDeFusionOptions.AsObject;
    static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
    static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
    static serializeBinaryToWriter(message: TurnDetectionOndewoDeFusionOptions, writer: jspb.BinaryWriter): void;
    static deserializeBinary(bytes: Uint8Array): TurnDetectionOndewoDeFusionOptions;
    static deserializeBinaryFromReader(message: TurnDetectionOndewoDeFusionOptions, reader: jspb.BinaryReader): TurnDetectionOndewoDeFusionOptions;
}

export namespace TurnDetectionOndewoDeFusionOptions {
    export type AsObject = {
        openaiLlmOptions?: OpenaiLlmOptions.AsObject,
        endOfTurnProbabilityThreshold?: number,
    }
}

export class TurnDetectionPipecatSmartTurnOptions extends jspb.Message { 

    hasModelName(): boolean;
    clearModelName(): void;
    getModelName(): string | undefined;
    setModelName(value: string): TurnDetectionPipecatSmartTurnOptions;

    hasTritonServerHost(): boolean;
    clearTritonServerHost(): void;
    getTritonServerHost(): string | undefined;
    setTritonServerHost(value: string): TurnDetectionPipecatSmartTurnOptions;

    hasTritonServerPort(): boolean;
    clearTritonServerPort(): void;
    getTritonServerPort(): number | undefined;
    setTritonServerPort(value: number): TurnDetectionPipecatSmartTurnOptions;

    hasMaxAudioSeconds(): boolean;
    clearMaxAudioSeconds(): void;
    getMaxAudioSeconds(): number | undefined;
    setMaxAudioSeconds(value: number): TurnDetectionPipecatSmartTurnOptions;

    hasTimeoutSeconds(): boolean;
    clearTimeoutSeconds(): void;
    getTimeoutSeconds(): number | undefined;
    setTimeoutSeconds(value: number): TurnDetectionPipecatSmartTurnOptions;

    hasEndOfTurnProbabilityThreshold(): boolean;
    clearEndOfTurnProbabilityThreshold(): void;
    getEndOfTurnProbabilityThreshold(): number | undefined;
    setEndOfTurnProbabilityThreshold(value: number): TurnDetectionPipecatSmartTurnOptions;

    serializeBinary(): Uint8Array;
    toObject(includeInstance?: boolean): TurnDetectionPipecatSmartTurnOptions.AsObject;
    static toObject(includeInstance: boolean, msg: TurnDetectionPipecatSmartTurnOptions): TurnDetectionPipecatSmartTurnOptions.AsObject;
    static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
    static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
    static serializeBinaryToWriter(message: TurnDetectionPipecatSmartTurnOptions, writer: jspb.BinaryWriter): void;
    static deserializeBinary(bytes: Uint8Array): TurnDetectionPipecatSmartTurnOptions;
    static deserializeBinaryFromReader(message: TurnDetectionPipecatSmartTurnOptions, reader: jspb.BinaryReader): TurnDetectionPipecatSmartTurnOptions;
}

export namespace TurnDetectionPipecatSmartTurnOptions {
    export type AsObject = {
        modelName?: string,
        tritonServerHost?: string,
        tritonServerPort?: number,
        maxAudioSeconds?: number,
        timeoutSeconds?: number,
        endOfTurnProbabilityThreshold?: number,
    }
}

export class TurnDetectionConversationContext extends jspb.Message { 
    clearTurnDetectionContextTurnsList(): void;
    getTurnDetectionContextTurnsList(): Array<TurnDetectionContextTurn>;
    setTurnDetectionContextTurnsList(value: Array<TurnDetectionContextTurn>): TurnDetectionConversationContext;
    addTurnDetectionContextTurns(value?: TurnDetectionContextTurn, index?: number): TurnDetectionContextTurn;

    serializeBinary(): Uint8Array;
    toObject(includeInstance?: boolean): TurnDetectionConversationContext.AsObject;
    static toObject(includeInstance: boolean, msg: TurnDetectionConversationContext): TurnDetectionConversationContext.AsObject;
    static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
    static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
    static serializeBinaryToWriter(message: TurnDetectionConversationContext, writer: jspb.BinaryWriter): void;
    static deserializeBinary(bytes: Uint8Array): TurnDetectionConversationContext;
    static deserializeBinaryFromReader(message: TurnDetectionConversationContext, reader: jspb.BinaryReader): TurnDetectionConversationContext;
}

export namespace TurnDetectionConversationContext {
    export type AsObject = {
        turnDetectionContextTurnsList: Array<TurnDetectionContextTurn.AsObject>,
    }
}

export class TurnDetectionContextTurn extends jspb.Message { 
    getRole(): TurnDetectionContextTurn.Role;
    setRole(value: TurnDetectionContextTurn.Role): TurnDetectionContextTurn;
    getText(): string;
    setText(value: string): TurnDetectionContextTurn;

    serializeBinary(): Uint8Array;
    toObject(includeInstance?: boolean): TurnDetectionContextTurn.AsObject;
    static toObject(includeInstance: boolean, msg: TurnDetectionContextTurn): TurnDetectionContextTurn.AsObject;
    static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
    static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
    static serializeBinaryToWriter(message: TurnDetectionContextTurn, writer: jspb.BinaryWriter): void;
    static deserializeBinary(bytes: Uint8Array): TurnDetectionContextTurn;
    static deserializeBinaryFromReader(message: TurnDetectionContextTurn, reader: jspb.BinaryReader): TurnDetectionContextTurn;
}

export namespace TurnDetectionContextTurn {
    export type AsObject = {
        role: TurnDetectionContextTurn.Role,
        text: string,
    }

    export enum Role {
    ROLE_UNSPECIFIED = 0,
    ROLE_USER = 1,
    ROLE_ASSISTANT = 2,
    }

}

export class TurnDetectionHoldBands extends jspb.Message { 
    clearTurnDetectionHoldBandsList(): void;
    getTurnDetectionHoldBandsList(): Array<TurnDetectionHoldBand>;
    setTurnDetectionHoldBandsList(value: Array<TurnDetectionHoldBand>): TurnDetectionHoldBands;
    addTurnDetectionHoldBands(value?: TurnDetectionHoldBand, index?: number): TurnDetectionHoldBand;

    serializeBinary(): Uint8Array;
    toObject(includeInstance?: boolean): TurnDetectionHoldBands.AsObject;
    static toObject(includeInstance: boolean, msg: TurnDetectionHoldBands): TurnDetectionHoldBands.AsObject;
    static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
    static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
    static serializeBinaryToWriter(message: TurnDetectionHoldBands, writer: jspb.BinaryWriter): void;
    static deserializeBinary(bytes: Uint8Array): TurnDetectionHoldBands;
    static deserializeBinaryFromReader(message: TurnDetectionHoldBands, reader: jspb.BinaryReader): TurnDetectionHoldBands;
}

export namespace TurnDetectionHoldBands {
    export type AsObject = {
        turnDetectionHoldBandsList: Array<TurnDetectionHoldBand.AsObject>,
    }
}

export class TurnDetectionHoldBand extends jspb.Message { 
    getUpperProbability(): number;
    setUpperProbability(value: number): TurnDetectionHoldBand;
    getMaxSilenceSeconds(): number;
    setMaxSilenceSeconds(value: number): TurnDetectionHoldBand;

    serializeBinary(): Uint8Array;
    toObject(includeInstance?: boolean): TurnDetectionHoldBand.AsObject;
    static toObject(includeInstance: boolean, msg: TurnDetectionHoldBand): TurnDetectionHoldBand.AsObject;
    static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
    static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
    static serializeBinaryToWriter(message: TurnDetectionHoldBand, writer: jspb.BinaryWriter): void;
    static deserializeBinary(bytes: Uint8Array): TurnDetectionHoldBand;
    static deserializeBinaryFromReader(message: TurnDetectionHoldBand, reader: jspb.BinaryReader): TurnDetectionHoldBand;
}

export namespace TurnDetectionHoldBand {
    export type AsObject = {
        upperProbability: number,
        maxSilenceSeconds: number,
    }
}

export class OpenaiLlmOptions extends jspb.Message { 

    hasApiKey(): boolean;
    clearApiKey(): void;
    getApiKey(): string | undefined;
    setApiKey(value: string): OpenaiLlmOptions;

    hasOrganization(): boolean;
    clearOrganization(): void;
    getOrganization(): string | undefined;
    setOrganization(value: string): OpenaiLlmOptions;

    hasProject(): boolean;
    clearProject(): void;
    getProject(): string | undefined;
    setProject(value: string): OpenaiLlmOptions;

    hasWebhookSecret(): boolean;
    clearWebhookSecret(): void;
    getWebhookSecret(): string | undefined;
    setWebhookSecret(value: string): OpenaiLlmOptions;

    hasBaseUrl(): boolean;
    clearBaseUrl(): void;
    getBaseUrl(): string | undefined;
    setBaseUrl(value: string): OpenaiLlmOptions;

    hasWebsocketBaseUrl(): boolean;
    clearWebsocketBaseUrl(): void;
    getWebsocketBaseUrl(): string | undefined;
    setWebsocketBaseUrl(value: string): OpenaiLlmOptions;

    hasTimeout(): boolean;
    clearTimeout(): void;
    getTimeout(): number | undefined;
    setTimeout(value: number): OpenaiLlmOptions;

    hasMaxRetries(): boolean;
    clearMaxRetries(): void;
    getMaxRetries(): number | undefined;
    setMaxRetries(value: number): OpenaiLlmOptions;

    getDefaultHeadersMap(): jspb.Map<string, string>;
    clearDefaultHeadersMap(): void;

    hasDefaultQuery(): boolean;
    clearDefaultQuery(): void;
    getDefaultQuery(): google_protobuf_struct_pb.Struct | undefined;
    setDefaultQuery(value?: google_protobuf_struct_pb.Struct): OpenaiLlmOptions;

    hasStrictResponseValidation(): boolean;
    clearStrictResponseValidation(): void;
    getStrictResponseValidation(): boolean | undefined;
    setStrictResponseValidation(value: boolean): OpenaiLlmOptions;
    getModel(): string;
    setModel(value: string): OpenaiLlmOptions;

    hasFrequencyPenalty(): boolean;
    clearFrequencyPenalty(): void;
    getFrequencyPenalty(): number | undefined;
    setFrequencyPenalty(value: number): OpenaiLlmOptions;

    getLogitBiasMap(): jspb.Map<string, number>;
    clearLogitBiasMap(): void;

    hasLogprobs(): boolean;
    clearLogprobs(): void;
    getLogprobs(): boolean | undefined;
    setLogprobs(value: boolean): OpenaiLlmOptions;

    hasMaxCompletionTokens(): boolean;
    clearMaxCompletionTokens(): void;
    getMaxCompletionTokens(): number | undefined;
    setMaxCompletionTokens(value: number): OpenaiLlmOptions;

    hasMaxTokens(): boolean;
    clearMaxTokens(): void;
    getMaxTokens(): number | undefined;
    setMaxTokens(value: number): OpenaiLlmOptions;

    hasMetadata(): boolean;
    clearMetadata(): void;
    getMetadata(): google_protobuf_struct_pb.Struct | undefined;
    setMetadata(value?: google_protobuf_struct_pb.Struct): OpenaiLlmOptions;

    hasN(): boolean;
    clearN(): void;
    getN(): number | undefined;
    setN(value: number): OpenaiLlmOptions;

    hasPresencePenalty(): boolean;
    clearPresencePenalty(): void;
    getPresencePenalty(): number | undefined;
    setPresencePenalty(value: number): OpenaiLlmOptions;

    hasPromptCacheKey(): boolean;
    clearPromptCacheKey(): void;
    getPromptCacheKey(): string | undefined;
    setPromptCacheKey(value: string): OpenaiLlmOptions;

    hasReasoningEffort(): boolean;
    clearReasoningEffort(): void;
    getReasoningEffort(): ReasoningEffort | undefined;
    setReasoningEffort(value: ReasoningEffort): OpenaiLlmOptions;

    hasSeed(): boolean;
    clearSeed(): void;
    getSeed(): number | undefined;
    setSeed(value: number): OpenaiLlmOptions;

    hasServiceTier(): boolean;
    clearServiceTier(): void;
    getServiceTier(): ServiceTier | undefined;
    setServiceTier(value: ServiceTier): OpenaiLlmOptions;
    clearStopList(): void;
    getStopList(): Array<string>;
    setStopList(value: Array<string>): OpenaiLlmOptions;
    addStop(value: string, index?: number): string;

    hasStore(): boolean;
    clearStore(): void;
    getStore(): boolean | undefined;
    setStore(value: boolean): OpenaiLlmOptions;

    hasTemperature(): boolean;
    clearTemperature(): void;
    getTemperature(): number | undefined;
    setTemperature(value: number): OpenaiLlmOptions;

    hasTopLogprobs(): boolean;
    clearTopLogprobs(): void;
    getTopLogprobs(): number | undefined;
    setTopLogprobs(value: number): OpenaiLlmOptions;

    hasTopP(): boolean;
    clearTopP(): void;
    getTopP(): number | undefined;
    setTopP(value: number): OpenaiLlmOptions;

    hasUser(): boolean;
    clearUser(): void;
    getUser(): string | undefined;
    setUser(value: string): OpenaiLlmOptions;

    hasVerbosity(): boolean;
    clearVerbosity(): void;
    getVerbosity(): Verbosity | undefined;
    setVerbosity(value: Verbosity): OpenaiLlmOptions;

    hasExtraHeaders(): boolean;
    clearExtraHeaders(): void;
    getExtraHeaders(): google_protobuf_struct_pb.Struct | undefined;
    setExtraHeaders(value?: google_protobuf_struct_pb.Struct): OpenaiLlmOptions;

    hasExtraQuery(): boolean;
    clearExtraQuery(): void;
    getExtraQuery(): google_protobuf_struct_pb.Struct | undefined;
    setExtraQuery(value?: google_protobuf_struct_pb.Struct): OpenaiLlmOptions;

    hasExtraBody(): boolean;
    clearExtraBody(): void;
    getExtraBody(): google_protobuf_struct_pb.Struct | undefined;
    setExtraBody(value?: google_protobuf_struct_pb.Struct): OpenaiLlmOptions;

    serializeBinary(): Uint8Array;
    toObject(includeInstance?: boolean): OpenaiLlmOptions.AsObject;
    static toObject(includeInstance: boolean, msg: OpenaiLlmOptions): OpenaiLlmOptions.AsObject;
    static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
    static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
    static serializeBinaryToWriter(message: OpenaiLlmOptions, writer: jspb.BinaryWriter): void;
    static deserializeBinary(bytes: Uint8Array): OpenaiLlmOptions;
    static deserializeBinaryFromReader(message: OpenaiLlmOptions, reader: jspb.BinaryReader): OpenaiLlmOptions;
}

export namespace OpenaiLlmOptions {
    export type AsObject = {
        apiKey?: string,
        organization?: string,
        project?: string,
        webhookSecret?: string,
        baseUrl?: string,
        websocketBaseUrl?: string,
        timeout?: number,
        maxRetries?: number,

        defaultHeadersMap: Array<[string, string]>,
        defaultQuery?: google_protobuf_struct_pb.Struct.AsObject,
        strictResponseValidation?: boolean,
        model: string,
        frequencyPenalty?: number,

        logitBiasMap: Array<[string, number]>,
        logprobs?: boolean,
        maxCompletionTokens?: number,
        maxTokens?: number,
        metadata?: google_protobuf_struct_pb.Struct.AsObject,
        n?: number,
        presencePenalty?: number,
        promptCacheKey?: string,
        reasoningEffort?: ReasoningEffort,
        seed?: number,
        serviceTier?: ServiceTier,
        stopList: Array<string>,
        store?: boolean,
        temperature?: number,
        topLogprobs?: number,
        topP?: number,
        user?: string,
        verbosity?: Verbosity,
        extraHeaders?: google_protobuf_struct_pb.Struct.AsObject,
        extraQuery?: google_protobuf_struct_pb.Struct.AsObject,
        extraBody?: google_protobuf_struct_pb.Struct.AsObject,
    }
}

export class VoiceActivityDetection extends jspb.Message { 
    getActive(): string;
    setActive(value: string): VoiceActivityDetection;
    getSamplingRate(): number;
    setSamplingRate(value: number): VoiceActivityDetection;

    hasPyannote(): boolean;
    clearPyannote(): void;
    getPyannote(): Pyannote | undefined;
    setPyannote(value?: Pyannote): VoiceActivityDetection;

    hasSilero(): boolean;
    clearSilero(): void;
    getSilero(): Silero | undefined;
    setSilero(value?: Silero): VoiceActivityDetection;

    hasWespeakerTsd(): boolean;
    clearWespeakerTsd(): void;
    getWespeakerTsd(): WespeakerTsd | undefined;
    setWespeakerTsd(value?: WespeakerTsd): VoiceActivityDetection;
    getVadMethod(): VadMethod;
    setVadMethod(value: VadMethod): VoiceActivityDetection;
    getTsdMethod(): TsdMethod;
    setTsdMethod(value: TsdMethod): VoiceActivityDetection;

    serializeBinary(): Uint8Array;
    toObject(includeInstance?: boolean): VoiceActivityDetection.AsObject;
    static toObject(includeInstance: boolean, msg: VoiceActivityDetection): VoiceActivityDetection.AsObject;
    static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
    static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
    static serializeBinaryToWriter(message: VoiceActivityDetection, writer: jspb.BinaryWriter): void;
    static deserializeBinary(bytes: Uint8Array): VoiceActivityDetection;
    static deserializeBinaryFromReader(message: VoiceActivityDetection, reader: jspb.BinaryReader): VoiceActivityDetection;
}

export namespace VoiceActivityDetection {
    export type AsObject = {
        active: string,
        samplingRate: number,
        pyannote?: Pyannote.AsObject,
        silero?: Silero.AsObject,
        wespeakerTsd?: WespeakerTsd.AsObject,
        vadMethod: VadMethod,
        tsdMethod: TsdMethod,
    }
}

export class Pyannote extends jspb.Message { 
    getModelName(): string;
    setModelName(value: string): Pyannote;
    getMinAudioSize(): number;
    setMinAudioSize(value: number): Pyannote;
    getMinDurationOff(): number;
    setMinDurationOff(value: number): Pyannote;
    getMinDurationOn(): number;
    setMinDurationOn(value: number): Pyannote;
    getTritonServerHost(): string;
    setTritonServerHost(value: string): Pyannote;
    getTritonServerPort(): number;
    setTritonServerPort(value: number): Pyannote;

    serializeBinary(): Uint8Array;
    toObject(includeInstance?: boolean): Pyannote.AsObject;
    static toObject(includeInstance: boolean, msg: Pyannote): Pyannote.AsObject;
    static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
    static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
    static serializeBinaryToWriter(message: Pyannote, writer: jspb.BinaryWriter): void;
    static deserializeBinary(bytes: Uint8Array): Pyannote;
    static deserializeBinaryFromReader(message: Pyannote, reader: jspb.BinaryReader): Pyannote;
}

export namespace Pyannote {
    export type AsObject = {
        modelName: string,
        minAudioSize: number,
        minDurationOff: number,
        minDurationOn: number,
        tritonServerHost: string,
        tritonServerPort: number,
    }
}

export class Silero extends jspb.Message { 
    getModelName(): string;
    setModelName(value: string): Silero;
    getMinAudioSize(): number;
    setMinAudioSize(value: number): Silero;

    hasThreshold(): boolean;
    clearThreshold(): void;
    getThreshold(): number | undefined;
    setThreshold(value: number): Silero;

    hasMinSpeechDurationMs(): boolean;
    clearMinSpeechDurationMs(): void;
    getMinSpeechDurationMs(): number | undefined;
    setMinSpeechDurationMs(value: number): Silero;

    hasMinSilenceDurationMs(): boolean;
    clearMinSilenceDurationMs(): void;
    getMinSilenceDurationMs(): number | undefined;
    setMinSilenceDurationMs(value: number): Silero;

    hasSpeechPadMs(): boolean;
    clearSpeechPadMs(): void;
    getSpeechPadMs(): number | undefined;
    setSpeechPadMs(value: number): Silero;
    getTritonServerHost(): string;
    setTritonServerHost(value: string): Silero;
    getTritonServerPort(): number;
    setTritonServerPort(value: number): Silero;

    serializeBinary(): Uint8Array;
    toObject(includeInstance?: boolean): Silero.AsObject;
    static toObject(includeInstance: boolean, msg: Silero): Silero.AsObject;
    static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
    static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
    static serializeBinaryToWriter(message: Silero, writer: jspb.BinaryWriter): void;
    static deserializeBinary(bytes: Uint8Array): Silero;
    static deserializeBinaryFromReader(message: Silero, reader: jspb.BinaryReader): Silero;
}

export namespace Silero {
    export type AsObject = {
        modelName: string,
        minAudioSize: number,
        threshold?: number,
        minSpeechDurationMs?: number,
        minSilenceDurationMs?: number,
        speechPadMs?: number,
        tritonServerHost: string,
        tritonServerPort: number,
    }
}

export class WespeakerTsd extends jspb.Message { 
    getActive(): boolean;
    setActive(value: boolean): WespeakerTsd;
    getModelName(): string;
    setModelName(value: string): WespeakerTsd;
    getTritonServerHost(): string;
    setTritonServerHost(value: string): WespeakerTsd;
    getTritonServerPort(): number;
    setTritonServerPort(value: number): WespeakerTsd;

    hasSimilarityThreshold(): boolean;
    clearSimilarityThreshold(): void;
    getSimilarityThreshold(): number | undefined;
    setSimilarityThreshold(value: number): WespeakerTsd;

    hasMinAudioLength(): boolean;
    clearMinAudioLength(): void;
    getMinAudioLength(): number | undefined;
    setMinAudioLength(value: number): WespeakerTsd;
    getReferenceMaxLength(): number;
    setReferenceMaxLength(value: number): WespeakerTsd;

    serializeBinary(): Uint8Array;
    toObject(includeInstance?: boolean): WespeakerTsd.AsObject;
    static toObject(includeInstance: boolean, msg: WespeakerTsd): WespeakerTsd.AsObject;
    static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
    static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
    static serializeBinaryToWriter(message: WespeakerTsd, writer: jspb.BinaryWriter): void;
    static deserializeBinary(bytes: Uint8Array): WespeakerTsd;
    static deserializeBinaryFromReader(message: WespeakerTsd, reader: jspb.BinaryReader): WespeakerTsd;
}

export namespace WespeakerTsd {
    export type AsObject = {
        active: boolean,
        modelName: string,
        tritonServerHost: string,
        tritonServerPort: number,
        similarityThreshold?: number,
        minAudioLength?: number,
        referenceMaxLength: number,
    }
}

export class PostProcessing extends jspb.Message { 
    clearPipelineList(): void;
    getPipelineList(): Array<string>;
    setPipelineList(value: Array<string>): PostProcessing;
    addPipeline(value: string, index?: number): string;

    hasPostProcessors(): boolean;
    clearPostProcessors(): void;
    getPostProcessors(): PostProcessors | undefined;
    setPostProcessors(value?: PostProcessors): PostProcessing;

    serializeBinary(): Uint8Array;
    toObject(includeInstance?: boolean): PostProcessing.AsObject;
    static toObject(includeInstance: boolean, msg: PostProcessing): PostProcessing.AsObject;
    static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
    static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
    static serializeBinaryToWriter(message: PostProcessing, writer: jspb.BinaryWriter): void;
    static deserializeBinary(bytes: Uint8Array): PostProcessing;
    static deserializeBinaryFromReader(message: PostProcessing, reader: jspb.BinaryReader): PostProcessing;
}

export namespace PostProcessing {
    export type AsObject = {
        pipelineList: Array<string>,
        postProcessors?: PostProcessors.AsObject,
    }
}

export class PostProcessors extends jspb.Message { 

    hasSymSpell(): boolean;
    clearSymSpell(): void;
    getSymSpell(): SymSpell | undefined;
    setSymSpell(value?: SymSpell): PostProcessors;

    hasNormalization(): boolean;
    clearNormalization(): void;
    getNormalization(): S2tNormalization | undefined;
    setNormalization(value?: S2tNormalization): PostProcessors;

    hasLlmPostProcessing(): boolean;
    clearLlmPostProcessing(): void;
    getLlmPostProcessing(): S2tLlmPostProcessing | undefined;
    setLlmPostProcessing(value?: S2tLlmPostProcessing): PostProcessors;

    serializeBinary(): Uint8Array;
    toObject(includeInstance?: boolean): PostProcessors.AsObject;
    static toObject(includeInstance: boolean, msg: PostProcessors): PostProcessors.AsObject;
    static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
    static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
    static serializeBinaryToWriter(message: PostProcessors, writer: jspb.BinaryWriter): void;
    static deserializeBinary(bytes: Uint8Array): PostProcessors;
    static deserializeBinaryFromReader(message: PostProcessors, reader: jspb.BinaryReader): PostProcessors;
}

export namespace PostProcessors {
    export type AsObject = {
        symSpell?: SymSpell.AsObject,
        normalization?: S2tNormalization.AsObject,
        llmPostProcessing?: S2tLlmPostProcessing.AsObject,
    }
}

export class SymSpell extends jspb.Message { 
    getDictPath(): string;
    setDictPath(value: string): SymSpell;
    getMaxDictionaryEditDistance(): number;
    setMaxDictionaryEditDistance(value: number): SymSpell;
    getPrefixLength(): number;
    setPrefixLength(value: number): SymSpell;

    serializeBinary(): Uint8Array;
    toObject(includeInstance?: boolean): SymSpell.AsObject;
    static toObject(includeInstance: boolean, msg: SymSpell): SymSpell.AsObject;
    static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
    static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
    static serializeBinaryToWriter(message: SymSpell, writer: jspb.BinaryWriter): void;
    static deserializeBinary(bytes: Uint8Array): SymSpell;
    static deserializeBinaryFromReader(message: SymSpell, reader: jspb.BinaryReader): SymSpell;
}

export namespace SymSpell {
    export type AsObject = {
        dictPath: string,
        maxDictionaryEditDistance: number,
        prefixLength: number,
    }
}

export class S2tNormalization extends jspb.Message { 
    getLanguage(): string;
    setLanguage(value: string): S2tNormalization;
    clearPipelineList(): void;
    getPipelineList(): Array<string>;
    setPipelineList(value: Array<string>): S2tNormalization;
    addPipeline(value: string, index?: number): string;

    serializeBinary(): Uint8Array;
    toObject(includeInstance?: boolean): S2tNormalization.AsObject;
    static toObject(includeInstance: boolean, msg: S2tNormalization): S2tNormalization.AsObject;
    static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
    static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
    static serializeBinaryToWriter(message: S2tNormalization, writer: jspb.BinaryWriter): void;
    static deserializeBinary(bytes: Uint8Array): S2tNormalization;
    static deserializeBinaryFromReader(message: S2tNormalization, reader: jspb.BinaryReader): S2tNormalization;
}

export namespace S2tNormalization {
    export type AsObject = {
        language: string,
        pipelineList: Array<string>,
    }
}

export class S2tLlmPostProcessing extends jspb.Message { 

    hasS2tLlmPostProcessingOpenaiOptions(): boolean;
    clearS2tLlmPostProcessingOpenaiOptions(): void;
    getS2tLlmPostProcessingOpenaiOptions(): OpenaiLlmOptions | undefined;
    setS2tLlmPostProcessingOpenaiOptions(value?: OpenaiLlmOptions): S2tLlmPostProcessing;

    hasS2tLlmPostProcessingSystemPrompt(): boolean;
    clearS2tLlmPostProcessingSystemPrompt(): void;
    getS2tLlmPostProcessingSystemPrompt(): string | undefined;
    setS2tLlmPostProcessingSystemPrompt(value: string): S2tLlmPostProcessing;

    hasS2tLlmPostProcessingEndingPrompt(): boolean;
    clearS2tLlmPostProcessingEndingPrompt(): void;
    getS2tLlmPostProcessingEndingPrompt(): string | undefined;
    setS2tLlmPostProcessingEndingPrompt(value: string): S2tLlmPostProcessing;

    hasS2tLlmPostProcessingCasingOptions(): boolean;
    clearS2tLlmPostProcessingCasingOptions(): void;
    getS2tLlmPostProcessingCasingOptions(): S2tLlmPostProcessingSubTaskOptions | undefined;
    setS2tLlmPostProcessingCasingOptions(value?: S2tLlmPostProcessingSubTaskOptions): S2tLlmPostProcessing;

    hasS2tLlmPostProcessingPunctuationOptions(): boolean;
    clearS2tLlmPostProcessingPunctuationOptions(): void;
    getS2tLlmPostProcessingPunctuationOptions(): S2tLlmPostProcessingSubTaskOptions | undefined;
    setS2tLlmPostProcessingPunctuationOptions(value?: S2tLlmPostProcessingSubTaskOptions): S2tLlmPostProcessing;

    hasS2tLlmPostProcessingSpellingCorrectionOptions(): boolean;
    clearS2tLlmPostProcessingSpellingCorrectionOptions(): void;
    getS2tLlmPostProcessingSpellingCorrectionOptions(): S2tLlmPostProcessingSubTaskOptions | undefined;
    setS2tLlmPostProcessingSpellingCorrectionOptions(value?: S2tLlmPostProcessingSubTaskOptions): S2tLlmPostProcessing;

    hasS2tLlmPostProcessingSemanticCorrectionOptions(): boolean;
    clearS2tLlmPostProcessingSemanticCorrectionOptions(): void;
    getS2tLlmPostProcessingSemanticCorrectionOptions(): S2tLlmPostProcessingSubTaskOptions | undefined;
    setS2tLlmPostProcessingSemanticCorrectionOptions(value?: S2tLlmPostProcessingSubTaskOptions): S2tLlmPostProcessing;

    hasS2tLlmPostProcessingTranslationOptions(): boolean;
    clearS2tLlmPostProcessingTranslationOptions(): void;
    getS2tLlmPostProcessingTranslationOptions(): S2tLlmPostProcessingTranslationOptions | undefined;
    setS2tLlmPostProcessingTranslationOptions(value?: S2tLlmPostProcessingTranslationOptions): S2tLlmPostProcessing;

    hasS2tLlmPostProcessingInverseNormalizationOptions(): boolean;
    clearS2tLlmPostProcessingInverseNormalizationOptions(): void;
    getS2tLlmPostProcessingInverseNormalizationOptions(): S2tLlmPostProcessingInverseNormalizationOptions | undefined;
    setS2tLlmPostProcessingInverseNormalizationOptions(value?: S2tLlmPostProcessingInverseNormalizationOptions): S2tLlmPostProcessing;

    hasS2tLlmPostProcessingNormalizationOptions(): boolean;
    clearS2tLlmPostProcessingNormalizationOptions(): void;
    getS2tLlmPostProcessingNormalizationOptions(): S2tLlmPostProcessingNormalizationOptions | undefined;
    setS2tLlmPostProcessingNormalizationOptions(value?: S2tLlmPostProcessingNormalizationOptions): S2tLlmPostProcessing;

    hasS2tLlmPostProcessingSummarizationOptions(): boolean;
    clearS2tLlmPostProcessingSummarizationOptions(): void;
    getS2tLlmPostProcessingSummarizationOptions(): S2tLlmPostProcessingSummarizationOptions | undefined;
    setS2tLlmPostProcessingSummarizationOptions(value?: S2tLlmPostProcessingSummarizationOptions): S2tLlmPostProcessing;

    hasS2tLlmPostProcessingUserPromptOptions(): boolean;
    clearS2tLlmPostProcessingUserPromptOptions(): void;
    getS2tLlmPostProcessingUserPromptOptions(): S2tLlmPostProcessingSubTaskOptions | undefined;
    setS2tLlmPostProcessingUserPromptOptions(value?: S2tLlmPostProcessingSubTaskOptions): S2tLlmPostProcessing;

    serializeBinary(): Uint8Array;
    toObject(includeInstance?: boolean): S2tLlmPostProcessing.AsObject;
    static toObject(includeInstance: boolean, msg: S2tLlmPostProcessing): S2tLlmPostProcessing.AsObject;
    static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
    static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
    static serializeBinaryToWriter(message: S2tLlmPostProcessing, writer: jspb.BinaryWriter): void;
    static deserializeBinary(bytes: Uint8Array): S2tLlmPostProcessing;
    static deserializeBinaryFromReader(message: S2tLlmPostProcessing, reader: jspb.BinaryReader): S2tLlmPostProcessing;
}

export namespace S2tLlmPostProcessing {
    export type AsObject = {
        s2tLlmPostProcessingOpenaiOptions?: OpenaiLlmOptions.AsObject,
        s2tLlmPostProcessingSystemPrompt?: string,
        s2tLlmPostProcessingEndingPrompt?: string,
        s2tLlmPostProcessingCasingOptions?: S2tLlmPostProcessingSubTaskOptions.AsObject,
        s2tLlmPostProcessingPunctuationOptions?: S2tLlmPostProcessingSubTaskOptions.AsObject,
        s2tLlmPostProcessingSpellingCorrectionOptions?: S2tLlmPostProcessingSubTaskOptions.AsObject,
        s2tLlmPostProcessingSemanticCorrectionOptions?: S2tLlmPostProcessingSubTaskOptions.AsObject,
        s2tLlmPostProcessingTranslationOptions?: S2tLlmPostProcessingTranslationOptions.AsObject,
        s2tLlmPostProcessingInverseNormalizationOptions?: S2tLlmPostProcessingInverseNormalizationOptions.AsObject,
        s2tLlmPostProcessingNormalizationOptions?: S2tLlmPostProcessingNormalizationOptions.AsObject,
        s2tLlmPostProcessingSummarizationOptions?: S2tLlmPostProcessingSummarizationOptions.AsObject,
        s2tLlmPostProcessingUserPromptOptions?: S2tLlmPostProcessingSubTaskOptions.AsObject,
    }
}

export class S2tLlmPostProcessingTranslationOptions extends jspb.Message { 

    hasActive(): boolean;
    clearActive(): void;
    getActive(): boolean | undefined;
    setActive(value: boolean): S2tLlmPostProcessingTranslationOptions;

    hasLanguage(): boolean;
    clearLanguage(): void;
    getLanguage(): string | undefined;
    setLanguage(value: string): S2tLlmPostProcessingTranslationOptions;

    hasPrompt(): boolean;
    clearPrompt(): void;
    getPrompt(): string | undefined;
    setPrompt(value: string): S2tLlmPostProcessingTranslationOptions;

    serializeBinary(): Uint8Array;
    toObject(includeInstance?: boolean): S2tLlmPostProcessingTranslationOptions.AsObject;
    static toObject(includeInstance: boolean, msg: S2tLlmPostProcessingTranslationOptions): S2tLlmPostProcessingTranslationOptions.AsObject;
    static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
    static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
    static serializeBinaryToWriter(message: S2tLlmPostProcessingTranslationOptions, writer: jspb.BinaryWriter): void;
    static deserializeBinary(bytes: Uint8Array): S2tLlmPostProcessingTranslationOptions;
    static deserializeBinaryFromReader(message: S2tLlmPostProcessingTranslationOptions, reader: jspb.BinaryReader): S2tLlmPostProcessingTranslationOptions;
}

export namespace S2tLlmPostProcessingTranslationOptions {
    export type AsObject = {
        active?: boolean,
        language?: string,
        prompt?: string,
    }
}

export class S2tLlmPostProcessingInverseNormalizationOptions extends jspb.Message { 

    hasActive(): boolean;
    clearActive(): void;
    getActive(): boolean | undefined;
    setActive(value: boolean): S2tLlmPostProcessingInverseNormalizationOptions;

    hasEmail(): boolean;
    clearEmail(): void;
    getEmail(): S2tLlmPostProcessingSubTaskOptions | undefined;
    setEmail(value?: S2tLlmPostProcessingSubTaskOptions): S2tLlmPostProcessingInverseNormalizationOptions;

    hasPhoneNumber(): boolean;
    clearPhoneNumber(): void;
    getPhoneNumber(): S2tLlmPostProcessingSubTaskOptions | undefined;
    setPhoneNumber(value?: S2tLlmPostProcessingSubTaskOptions): S2tLlmPostProcessingInverseNormalizationOptions;

    hasDateAndTime(): boolean;
    clearDateAndTime(): void;
    getDateAndTime(): S2tLlmPostProcessingSubTaskOptions | undefined;
    setDateAndTime(value?: S2tLlmPostProcessingSubTaskOptions): S2tLlmPostProcessingInverseNormalizationOptions;

    hasCreditCardNumber(): boolean;
    clearCreditCardNumber(): void;
    getCreditCardNumber(): S2tLlmPostProcessingSubTaskOptions | undefined;
    setCreditCardNumber(value?: S2tLlmPostProcessingSubTaskOptions): S2tLlmPostProcessingInverseNormalizationOptions;

    hasSocialSecurityNumber(): boolean;
    clearSocialSecurityNumber(): void;
    getSocialSecurityNumber(): S2tLlmPostProcessingSubTaskOptions | undefined;
    setSocialSecurityNumber(value?: S2tLlmPostProcessingSubTaskOptions): S2tLlmPostProcessingInverseNormalizationOptions;

    hasTimeZone(): boolean;
    clearTimeZone(): void;
    getTimeZone(): S2tLlmPostProcessingSubTaskOptions | undefined;
    setTimeZone(value?: S2tLlmPostProcessingSubTaskOptions): S2tLlmPostProcessingInverseNormalizationOptions;

    serializeBinary(): Uint8Array;
    toObject(includeInstance?: boolean): S2tLlmPostProcessingInverseNormalizationOptions.AsObject;
    static toObject(includeInstance: boolean, msg: S2tLlmPostProcessingInverseNormalizationOptions): S2tLlmPostProcessingInverseNormalizationOptions.AsObject;
    static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
    static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
    static serializeBinaryToWriter(message: S2tLlmPostProcessingInverseNormalizationOptions, writer: jspb.BinaryWriter): void;
    static deserializeBinary(bytes: Uint8Array): S2tLlmPostProcessingInverseNormalizationOptions;
    static deserializeBinaryFromReader(message: S2tLlmPostProcessingInverseNormalizationOptions, reader: jspb.BinaryReader): S2tLlmPostProcessingInverseNormalizationOptions;
}

export namespace S2tLlmPostProcessingInverseNormalizationOptions {
    export type AsObject = {
        active?: boolean,
        email?: S2tLlmPostProcessingSubTaskOptions.AsObject,
        phoneNumber?: S2tLlmPostProcessingSubTaskOptions.AsObject,
        dateAndTime?: S2tLlmPostProcessingSubTaskOptions.AsObject,
        creditCardNumber?: S2tLlmPostProcessingSubTaskOptions.AsObject,
        socialSecurityNumber?: S2tLlmPostProcessingSubTaskOptions.AsObject,
        timeZone?: S2tLlmPostProcessingSubTaskOptions.AsObject,
    }
}

export class S2tLlmPostProcessingNormalizationOptions extends jspb.Message { 

    hasActive(): boolean;
    clearActive(): void;
    getActive(): boolean | undefined;
    setActive(value: boolean): S2tLlmPostProcessingNormalizationOptions;

    hasEmail(): boolean;
    clearEmail(): void;
    getEmail(): S2tLlmPostProcessingSubTaskOptions | undefined;
    setEmail(value?: S2tLlmPostProcessingSubTaskOptions): S2tLlmPostProcessingNormalizationOptions;

    hasPhoneNumber(): boolean;
    clearPhoneNumber(): void;
    getPhoneNumber(): S2tLlmPostProcessingSubTaskOptions | undefined;
    setPhoneNumber(value?: S2tLlmPostProcessingSubTaskOptions): S2tLlmPostProcessingNormalizationOptions;

    hasDateAndTime(): boolean;
    clearDateAndTime(): void;
    getDateAndTime(): S2tLlmPostProcessingSubTaskOptions | undefined;
    setDateAndTime(value?: S2tLlmPostProcessingSubTaskOptions): S2tLlmPostProcessingNormalizationOptions;

    hasCreditCardNumber(): boolean;
    clearCreditCardNumber(): void;
    getCreditCardNumber(): S2tLlmPostProcessingSubTaskOptions | undefined;
    setCreditCardNumber(value?: S2tLlmPostProcessingSubTaskOptions): S2tLlmPostProcessingNormalizationOptions;

    hasSocialSecurityNumber(): boolean;
    clearSocialSecurityNumber(): void;
    getSocialSecurityNumber(): S2tLlmPostProcessingSubTaskOptions | undefined;
    setSocialSecurityNumber(value?: S2tLlmPostProcessingSubTaskOptions): S2tLlmPostProcessingNormalizationOptions;

    hasTimeZone(): boolean;
    clearTimeZone(): void;
    getTimeZone(): S2tLlmPostProcessingSubTaskOptions | undefined;
    setTimeZone(value?: S2tLlmPostProcessingSubTaskOptions): S2tLlmPostProcessingNormalizationOptions;

    serializeBinary(): Uint8Array;
    toObject(includeInstance?: boolean): S2tLlmPostProcessingNormalizationOptions.AsObject;
    static toObject(includeInstance: boolean, msg: S2tLlmPostProcessingNormalizationOptions): S2tLlmPostProcessingNormalizationOptions.AsObject;
    static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
    static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
    static serializeBinaryToWriter(message: S2tLlmPostProcessingNormalizationOptions, writer: jspb.BinaryWriter): void;
    static deserializeBinary(bytes: Uint8Array): S2tLlmPostProcessingNormalizationOptions;
    static deserializeBinaryFromReader(message: S2tLlmPostProcessingNormalizationOptions, reader: jspb.BinaryReader): S2tLlmPostProcessingNormalizationOptions;
}

export namespace S2tLlmPostProcessingNormalizationOptions {
    export type AsObject = {
        active?: boolean,
        email?: S2tLlmPostProcessingSubTaskOptions.AsObject,
        phoneNumber?: S2tLlmPostProcessingSubTaskOptions.AsObject,
        dateAndTime?: S2tLlmPostProcessingSubTaskOptions.AsObject,
        creditCardNumber?: S2tLlmPostProcessingSubTaskOptions.AsObject,
        socialSecurityNumber?: S2tLlmPostProcessingSubTaskOptions.AsObject,
        timeZone?: S2tLlmPostProcessingSubTaskOptions.AsObject,
    }
}

export class S2tLlmPostProcessingSummarizationOptions extends jspb.Message { 

    hasActive(): boolean;
    clearActive(): void;
    getActive(): boolean | undefined;
    setActive(value: boolean): S2tLlmPostProcessingSummarizationOptions;

    hasPrompt(): boolean;
    clearPrompt(): void;
    getPrompt(): string | undefined;
    setPrompt(value: string): S2tLlmPostProcessingSummarizationOptions;

    hasMinChars(): boolean;
    clearMinChars(): void;
    getMinChars(): number | undefined;
    setMinChars(value: number): S2tLlmPostProcessingSummarizationOptions;

    hasMaxChars(): boolean;
    clearMaxChars(): void;
    getMaxChars(): number | undefined;
    setMaxChars(value: number): S2tLlmPostProcessingSummarizationOptions;

    serializeBinary(): Uint8Array;
    toObject(includeInstance?: boolean): S2tLlmPostProcessingSummarizationOptions.AsObject;
    static toObject(includeInstance: boolean, msg: S2tLlmPostProcessingSummarizationOptions): S2tLlmPostProcessingSummarizationOptions.AsObject;
    static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
    static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
    static serializeBinaryToWriter(message: S2tLlmPostProcessingSummarizationOptions, writer: jspb.BinaryWriter): void;
    static deserializeBinary(bytes: Uint8Array): S2tLlmPostProcessingSummarizationOptions;
    static deserializeBinaryFromReader(message: S2tLlmPostProcessingSummarizationOptions, reader: jspb.BinaryReader): S2tLlmPostProcessingSummarizationOptions;
}

export namespace S2tLlmPostProcessingSummarizationOptions {
    export type AsObject = {
        active?: boolean,
        prompt?: string,
        minChars?: number,
        maxChars?: number,
    }
}

export class S2tLlmPostProcessingSubTaskOptions extends jspb.Message { 

    hasActive(): boolean;
    clearActive(): void;
    getActive(): boolean | undefined;
    setActive(value: boolean): S2tLlmPostProcessingSubTaskOptions;

    hasPrompt(): boolean;
    clearPrompt(): void;
    getPrompt(): string | undefined;
    setPrompt(value: string): S2tLlmPostProcessingSubTaskOptions;

    serializeBinary(): Uint8Array;
    toObject(includeInstance?: boolean): S2tLlmPostProcessingSubTaskOptions.AsObject;
    static toObject(includeInstance: boolean, msg: S2tLlmPostProcessingSubTaskOptions): S2tLlmPostProcessingSubTaskOptions.AsObject;
    static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
    static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
    static serializeBinaryToWriter(message: S2tLlmPostProcessingSubTaskOptions, writer: jspb.BinaryWriter): void;
    static deserializeBinary(bytes: Uint8Array): S2tLlmPostProcessingSubTaskOptions;
    static deserializeBinaryFromReader(message: S2tLlmPostProcessingSubTaskOptions, reader: jspb.BinaryReader): S2tLlmPostProcessingSubTaskOptions;
}

export namespace S2tLlmPostProcessingSubTaskOptions {
    export type AsObject = {
        active?: boolean,
        prompt?: string,
    }
}

export class Logging extends jspb.Message { 
    getType(): string;
    setType(value: string): Logging;
    getPath(): string;
    setPath(value: string): Logging;

    serializeBinary(): Uint8Array;
    toObject(includeInstance?: boolean): Logging.AsObject;
    static toObject(includeInstance: boolean, msg: Logging): Logging.AsObject;
    static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
    static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
    static serializeBinaryToWriter(message: Logging, writer: jspb.BinaryWriter): void;
    static deserializeBinary(bytes: Uint8Array): Logging;
    static deserializeBinaryFromReader(message: Logging, reader: jspb.BinaryReader): Logging;
}

export namespace Logging {
    export type AsObject = {
        type: string,
        path: string,
    }
}

export class ListS2tLanguageModelsRequest extends jspb.Message { 
    clearIdsList(): void;
    getIdsList(): Array<string>;
    setIdsList(value: Array<string>): ListS2tLanguageModelsRequest;
    addIds(value: string, index?: number): string;

    serializeBinary(): Uint8Array;
    toObject(includeInstance?: boolean): ListS2tLanguageModelsRequest.AsObject;
    static toObject(includeInstance: boolean, msg: ListS2tLanguageModelsRequest): ListS2tLanguageModelsRequest.AsObject;
    static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
    static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
    static serializeBinaryToWriter(message: ListS2tLanguageModelsRequest, writer: jspb.BinaryWriter): void;
    static deserializeBinary(bytes: Uint8Array): ListS2tLanguageModelsRequest;
    static deserializeBinaryFromReader(message: ListS2tLanguageModelsRequest, reader: jspb.BinaryReader): ListS2tLanguageModelsRequest;
}

export namespace ListS2tLanguageModelsRequest {
    export type AsObject = {
        idsList: Array<string>,
    }
}

export class LanguageModelPipelineId extends jspb.Message { 
    getPipelineId(): string;
    setPipelineId(value: string): LanguageModelPipelineId;
    clearModelNamesList(): void;
    getModelNamesList(): Array<string>;
    setModelNamesList(value: Array<string>): LanguageModelPipelineId;
    addModelNames(value: string, index?: number): string;

    serializeBinary(): Uint8Array;
    toObject(includeInstance?: boolean): LanguageModelPipelineId.AsObject;
    static toObject(includeInstance: boolean, msg: LanguageModelPipelineId): LanguageModelPipelineId.AsObject;
    static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
    static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
    static serializeBinaryToWriter(message: LanguageModelPipelineId, writer: jspb.BinaryWriter): void;
    static deserializeBinary(bytes: Uint8Array): LanguageModelPipelineId;
    static deserializeBinaryFromReader(message: LanguageModelPipelineId, reader: jspb.BinaryReader): LanguageModelPipelineId;
}

export namespace LanguageModelPipelineId {
    export type AsObject = {
        pipelineId: string,
        modelNamesList: Array<string>,
    }
}

export class ListS2tLanguageModelsResponse extends jspb.Message { 
    clearLmPipelineIdsList(): void;
    getLmPipelineIdsList(): Array<LanguageModelPipelineId>;
    setLmPipelineIdsList(value: Array<LanguageModelPipelineId>): ListS2tLanguageModelsResponse;
    addLmPipelineIds(value?: LanguageModelPipelineId, index?: number): LanguageModelPipelineId;

    serializeBinary(): Uint8Array;
    toObject(includeInstance?: boolean): ListS2tLanguageModelsResponse.AsObject;
    static toObject(includeInstance: boolean, msg: ListS2tLanguageModelsResponse): ListS2tLanguageModelsResponse.AsObject;
    static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
    static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
    static serializeBinaryToWriter(message: ListS2tLanguageModelsResponse, writer: jspb.BinaryWriter): void;
    static deserializeBinary(bytes: Uint8Array): ListS2tLanguageModelsResponse;
    static deserializeBinaryFromReader(message: ListS2tLanguageModelsResponse, reader: jspb.BinaryReader): ListS2tLanguageModelsResponse;
}

export namespace ListS2tLanguageModelsResponse {
    export type AsObject = {
        lmPipelineIdsList: Array<LanguageModelPipelineId.AsObject>,
    }
}

export class CreateUserLanguageModelRequest extends jspb.Message { 
    getLanguageModelName(): string;
    setLanguageModelName(value: string): CreateUserLanguageModelRequest;

    serializeBinary(): Uint8Array;
    toObject(includeInstance?: boolean): CreateUserLanguageModelRequest.AsObject;
    static toObject(includeInstance: boolean, msg: CreateUserLanguageModelRequest): CreateUserLanguageModelRequest.AsObject;
    static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
    static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
    static serializeBinaryToWriter(message: CreateUserLanguageModelRequest, writer: jspb.BinaryWriter): void;
    static deserializeBinary(bytes: Uint8Array): CreateUserLanguageModelRequest;
    static deserializeBinaryFromReader(message: CreateUserLanguageModelRequest, reader: jspb.BinaryReader): CreateUserLanguageModelRequest;
}

export namespace CreateUserLanguageModelRequest {
    export type AsObject = {
        languageModelName: string,
    }
}

export class DeleteUserLanguageModelRequest extends jspb.Message { 
    getLanguageModelName(): string;
    setLanguageModelName(value: string): DeleteUserLanguageModelRequest;

    serializeBinary(): Uint8Array;
    toObject(includeInstance?: boolean): DeleteUserLanguageModelRequest.AsObject;
    static toObject(includeInstance: boolean, msg: DeleteUserLanguageModelRequest): DeleteUserLanguageModelRequest.AsObject;
    static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
    static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
    static serializeBinaryToWriter(message: DeleteUserLanguageModelRequest, writer: jspb.BinaryWriter): void;
    static deserializeBinary(bytes: Uint8Array): DeleteUserLanguageModelRequest;
    static deserializeBinaryFromReader(message: DeleteUserLanguageModelRequest, reader: jspb.BinaryReader): DeleteUserLanguageModelRequest;
}

export namespace DeleteUserLanguageModelRequest {
    export type AsObject = {
        languageModelName: string,
    }
}

export class AddDataToUserLanguageModelRequest extends jspb.Message { 
    getLanguageModelName(): string;
    setLanguageModelName(value: string): AddDataToUserLanguageModelRequest;
    getZippedData(): Uint8Array | string;
    getZippedData_asU8(): Uint8Array;
    getZippedData_asB64(): string;
    setZippedData(value: Uint8Array | string): AddDataToUserLanguageModelRequest;

    serializeBinary(): Uint8Array;
    toObject(includeInstance?: boolean): AddDataToUserLanguageModelRequest.AsObject;
    static toObject(includeInstance: boolean, msg: AddDataToUserLanguageModelRequest): AddDataToUserLanguageModelRequest.AsObject;
    static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
    static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
    static serializeBinaryToWriter(message: AddDataToUserLanguageModelRequest, writer: jspb.BinaryWriter): void;
    static deserializeBinary(bytes: Uint8Array): AddDataToUserLanguageModelRequest;
    static deserializeBinaryFromReader(message: AddDataToUserLanguageModelRequest, reader: jspb.BinaryReader): AddDataToUserLanguageModelRequest;
}

export namespace AddDataToUserLanguageModelRequest {
    export type AsObject = {
        languageModelName: string,
        zippedData: Uint8Array | string,
    }
}

export class TrainUserLanguageModelRequest extends jspb.Message { 
    getLanguageModelName(): string;
    setLanguageModelName(value: string): TrainUserLanguageModelRequest;
    getOrder(): number;
    setOrder(value: number): TrainUserLanguageModelRequest;

    serializeBinary(): Uint8Array;
    toObject(includeInstance?: boolean): TrainUserLanguageModelRequest.AsObject;
    static toObject(includeInstance: boolean, msg: TrainUserLanguageModelRequest): TrainUserLanguageModelRequest.AsObject;
    static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
    static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
    static serializeBinaryToWriter(message: TrainUserLanguageModelRequest, writer: jspb.BinaryWriter): void;
    static deserializeBinary(bytes: Uint8Array): TrainUserLanguageModelRequest;
    static deserializeBinaryFromReader(message: TrainUserLanguageModelRequest, reader: jspb.BinaryReader): TrainUserLanguageModelRequest;
}

export namespace TrainUserLanguageModelRequest {
    export type AsObject = {
        languageModelName: string,
        order: number,
    }
}

export class ListS2tNormalizationPipelinesRequest extends jspb.Message { 
    getLanguage(): string;
    setLanguage(value: string): ListS2tNormalizationPipelinesRequest;

    serializeBinary(): Uint8Array;
    toObject(includeInstance?: boolean): ListS2tNormalizationPipelinesRequest.AsObject;
    static toObject(includeInstance: boolean, msg: ListS2tNormalizationPipelinesRequest): ListS2tNormalizationPipelinesRequest.AsObject;
    static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
    static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
    static serializeBinaryToWriter(message: ListS2tNormalizationPipelinesRequest, writer: jspb.BinaryWriter): void;
    static deserializeBinary(bytes: Uint8Array): ListS2tNormalizationPipelinesRequest;
    static deserializeBinaryFromReader(message: ListS2tNormalizationPipelinesRequest, reader: jspb.BinaryReader): ListS2tNormalizationPipelinesRequest;
}

export namespace ListS2tNormalizationPipelinesRequest {
    export type AsObject = {
        language: string,
    }
}

export class ListS2tNormalizationPipelinesResponse extends jspb.Message { 
    clearS2tNormalizationPipelinesList(): void;
    getS2tNormalizationPipelinesList(): Array<string>;
    setS2tNormalizationPipelinesList(value: Array<string>): ListS2tNormalizationPipelinesResponse;
    addS2tNormalizationPipelines(value: string, index?: number): string;

    serializeBinary(): Uint8Array;
    toObject(includeInstance?: boolean): ListS2tNormalizationPipelinesResponse.AsObject;
    static toObject(includeInstance: boolean, msg: ListS2tNormalizationPipelinesResponse): ListS2tNormalizationPipelinesResponse.AsObject;
    static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
    static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
    static serializeBinaryToWriter(message: ListS2tNormalizationPipelinesResponse, writer: jspb.BinaryWriter): void;
    static deserializeBinary(bytes: Uint8Array): ListS2tNormalizationPipelinesResponse;
    static deserializeBinaryFromReader(message: ListS2tNormalizationPipelinesResponse, reader: jspb.BinaryReader): ListS2tNormalizationPipelinesResponse;
}

export namespace ListS2tNormalizationPipelinesResponse {
    export type AsObject = {
        s2tNormalizationPipelinesList: Array<string>,
    }
}

export enum Decoding {
    DEFAULT = 0,
    GREEDY = 1,
    BEAM_SEARCH_WITH_LM = 2,
    BEAM_SEARCH = 3,
}

export enum InferenceBackend {
    INFERENCE_BACKEND_UNKNOWN = 0,
    INFERENCE_BACKEND_PYTORCH = 1,
    INFERENCE_BACKEND_FLAX = 2,
    INFERENCE_BACKEND_CLOUD_SERVICE_AMAZON = 3,
    INFERENCE_BACKEND_CLOUD_SERVICE_DEEPGRAM = 4,
    INFERENCE_BACKEND_CLOUD_SERVICE_GOOGLE = 5,
    INFERENCE_BACKEND_CLOUD_SERVICE_MICROSOFT = 6,
}

export enum ServiceTier {
    SERVICE_TIER_UNSPECIFIED = 0,
    SERVICE_TIER_AUTO = 1,
    SERVICE_TIER_DEFAULT = 2,
    SERVICE_TIER_FLEX = 3,
    SERVICE_TIER_SCALE = 4,
    SERVICE_TIER_PRIORITY = 5,
}

export enum Verbosity {
    VERBOSITY_UNSPECIFIED = 0,
    VERBOSITY_LOW = 1,
    VERBOSITY_MEDIUM = 2,
    VERBOSITY_HIGH = 3,
}

export enum ReasoningEffort {
    REASONING_EFFORT_UNSPECIFIED = 0,
    REASONING_EFFORT_MINIMAL = 1,
    REASONING_EFFORT_LOW = 2,
    REASONING_EFFORT_MEDIUM = 3,
    REASONING_EFFORT_HIGH = 4,
}

export enum VadMethod {
    VAD_METHOD_UNSPECIFIED = 0,
    VAD_METHOD_PYANNOTE = 1,
    VAD_METHOD_SILERO = 2,
}

export enum TsdMethod {
    TSD_METHOD_UNSPECIFIED = 0,
    TSD_METHOD_NONE = 1,
    TSD_METHOD_PYANNOTE = 2,
    TSD_METHOD_WESPEAKER = 3,
}
