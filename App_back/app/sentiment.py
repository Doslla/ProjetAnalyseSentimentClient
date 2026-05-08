from textblob import TextBlob


def analyze_sentiment(text):
    analysis = TextBlob(text)

    polarity = analysis.sentiment.polarity

    if polarity > 0:
        sentiment = "positif"
    elif polarity < 0:
        sentiment = "négatif"
    else:
        sentiment = "neutre"

    return sentiment, polarity