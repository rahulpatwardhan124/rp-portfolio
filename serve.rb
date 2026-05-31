require 'webrick'
root = File.dirname(File.absolute_path(__FILE__))
s = WEBrick::HTTPServer.new(Port: 3456, DocumentRoot: root, Logger: WEBrick::Log.new('/dev/null'), AccessLog: [])
trap('INT') { s.shutdown }
s.start
