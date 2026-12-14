# Keep undated reading records out of date archives based on file timestamps.
require 'jekyll-archives-v2'

module BookReadingDates
  def date_attr_hash(documents, format)
    dated = documents.reject do |document|
      document.collection.label == 'books' &&
        !document.data['started'] && !document.data['finished']
    end
    super(dated, format)
  end
end

Jekyll::ArchivesV2::Archives.prepend(BookReadingDates)
